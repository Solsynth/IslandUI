/**
 * The native drive transport for Island UI: listing, breadcrumbs and uploads
 * talk straight to the Solar Network drive API instead of a picker iframe.
 *
 * One `createDriveClient()` call binds a client to a drive API mount. The
 * default mount follows `configureIsland({ driveBaseUrl })` as
 * `${driveBaseUrl}/drive` (for example `https://api.solian.app/drive`). A
 * deployment whose drive shares the app's origin and `/api` mount passes
 * `baseUrl: '/api'` instead.
 */

import {
  ApiError,
  createApiClient,
  resolveApiCredentials,
  type ApiClient,
  type ApiClientOptions,
  type ApiRequestInit,
} from './api'
import { getIslandConfig } from './config'
import type {
  DriveBreadcrumb,
  DriveClient,
  DriveFile,
  DriveListQuery,
  DrivePage,
  DriveUploadOptions,
} from '../types/drive'

/** The drive API mount derived from `configureIsland()`, without a trailing slash. */
export function getDriveApiBase(): string {
  const origin = getIslandConfig().driveBaseUrl.trim().replace(/\/+$/, '')
  if (!origin) return '/drive'
  return /\/drive$/i.test(origin) ? origin : `${origin}/drive`
}

/** Options for `createDriveClient`. `baseUrl` names the drive API mount. */
export interface DriveClientOptions extends Omit<ApiClientOptions, 'baseUrl'> {
  /**
   * Drive API mount without a trailing slash. Defaults to
   * `${driveBaseUrl}/drive`; pass `/api` for a same-origin DysonFS master.
   */
  baseUrl?: string
}

type HeaderOption = HeadersInit | (() => HeadersInit)

function resolveDefaultHeaders(option: HeaderOption | undefined): Headers {
  const headers = new Headers()
  if (!option) return headers
  try {
    const source = typeof option === 'function' ? option() : option
    new Headers(source).forEach((value, key) => headers.set(key, value))
  } catch {
    // A broken header provider must not prevent the request from being made.
  }
  return headers
}

function withQuery(
  path: string,
  query: Record<string, string | number | boolean | undefined>,
): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue
    params.set(key, String(value))
  }
  const suffix = params.toString()
  return suffix ? `${path}?${suffix}` : path
}

function listQuery(query: DriveListQuery = {}): Record<string, string | number | boolean | undefined> {
  return {
    take: query.take ?? 50,
    offset: query.offset,
    query: query.query?.trim() || undefined,
    order: query.order,
    orderDesc: query.orderDesc,
    pool_id: query.poolId,
    is_folder: query.isFolder,
    indexed: query.indexed,
    recycled: query.recycled,
  }
}

function canUseProxy(caught: unknown): boolean {
  if (!(caught instanceof ApiError)) return false
  return (
    caught.useProxiedUpload ||
    caught.status === 0 ||
    caught.status === 404 ||
    caught.status === 405 ||
    caught.status >= 500
  )
}

function uploadTaskError(caught: unknown, fallback = 'The transfer failed.'): string {
  if (caught instanceof Error && caught.message) return caught.message
  return fallback
}

interface PreparedUpload {
  taskId: string
  uploadUrl?: string
  uploadId?: string
  partSize?: number
  partCount?: number
  uploadedParts?: number[]
  contentType?: string
}

interface PresignedPart {
  uploadUrl: string
}

/** Above this size, multipart parallelism beats one long PUT. */
const MULTIPART_THRESHOLD = 64 * 1024 * 1024
const PART_UPLOAD_CONCURRENCY = 3

interface DriveTransport {
  api: ApiClient
  baseUrl: string
  credentials: RequestCredentials
  headers: HeaderOption | undefined
  onUnauthorized?: () => Promise<unknown> | unknown
}

function reportProgress(options: DriveUploadOptions, loaded: number, total: number): void {
  if (total <= 0) {
    options.onProgress?.(100)
    return
  }
  options.onProgress?.(Math.min(100, Math.round((loaded / total) * 100)))
}

function putBlob(
  url: string,
  body: Blob,
  contentType: string | null,
  onProgress: (loaded: number) => void,
  signal: AbortSignal,
): Promise<void> {
  const { promise, resolve, reject } = Promise.withResolvers<void>()
  const xhr = new XMLHttpRequest()
  xhr.open('PUT', url)
  xhr.withCredentials = false
  if (contentType) xhr.setRequestHeader('Content-Type', contentType)

  const abort = () => xhr.abort()
  signal.addEventListener('abort', abort, { once: true })
  const settle = (fn: () => void) => {
    signal.removeEventListener('abort', abort)
    fn()
  }

  xhr.upload.addEventListener('progress', (event) => {
    if (!event.lengthComputable) return
    onProgress(Math.min(event.loaded, body.size))
  })
  xhr.addEventListener('load', () => {
    settle(() => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(body.size)
        resolve()
        return
      }
      reject(new ApiError(xhr.statusText || 'Upload failed', xhr.status))
    })
  })
  xhr.addEventListener('error', () => {
    settle(() => reject(new ApiError('The connection dropped during the upload.', 0)))
  })
  xhr.addEventListener('abort', () => {
    settle(() => reject(new ApiError('The upload was cancelled.', 0)))
  })
  xhr.send(body)
  return promise
}

function uploadProxied(
  transport: DriveTransport,
  file: File,
  options: DriveUploadOptions,
): Promise<DriveFile> {
  const { promise, resolve, reject } = Promise.withResolvers<DriveFile>()
  const form = new FormData()
  form.set('file', file)
  form.set('index', String(options.indexed !== false))
  if (options.parentId) form.set('parent_id', options.parentId)
  if (options.poolId) form.set('pool_id', options.poolId)
  if (options.usage) form.set('usage', options.usage)
  if (options.applicationType) form.set('application_type', options.applicationType)
  if (options.description) form.set('description', options.description)

  const path = '/files/upload/direct'
  const url = transport.baseUrl ? `${transport.baseUrl}${path}` : path
  const xhr = new XMLHttpRequest()
  xhr.open('POST', url)
  xhr.withCredentials = transport.credentials === 'include'
  const headers = resolveDefaultHeaders(transport.headers)
  if (!headers.has('Accept')) headers.set('Accept', 'application/json')
  headers.forEach((value, key) => xhr.setRequestHeader(key, value))

  const abort = () => xhr.abort()
  if (options.signal?.aborted) {
    reject(new ApiError('The upload was cancelled.', 0))
    return promise
  }
  options.signal?.addEventListener('abort', abort, { once: true })

  xhr.upload.addEventListener('progress', (event) => {
    if (!event.lengthComputable || event.total === 0) return
    options.onProgress?.(Math.round((event.loaded / event.total) * 100))
  })

  const cleanup = () => options.signal?.removeEventListener('abort', abort)

  xhr.addEventListener('load', () => {
    cleanup()
    if (xhr.status >= 200 && xhr.status < 300) {
      try {
        const parsed = JSON.parse(xhr.responseText) as DriveFile
        options.onProgress?.(100)
        resolve(parsed)
      } catch {
        reject(new ApiError('The drive returned an unreadable answer.', 502))
      }
      return
    }
    let message = xhr.statusText || 'Upload failed'
    try {
      const payload = JSON.parse(xhr.responseText) as { error?: string; message?: string }
      message = payload.message || payload.error || message
    } catch {
      // Keep the HTTP status text.
    }
    if (xhr.status === 401) {
      void Promise.resolve(transport.onUnauthorized?.()).catch(() => undefined)
    }
    reject(new ApiError(message, xhr.status))
  })

  xhr.addEventListener('error', () => {
    cleanup()
    reject(new ApiError('The connection dropped during the upload.', 0))
  })

  xhr.addEventListener('abort', () => {
    cleanup()
    reject(new ApiError('The upload was cancelled.', 0))
  })

  xhr.send(form)
  return promise
}

async function cancelUploadRequest(transport: DriveTransport, taskId: string): Promise<void> {
  try {
    await transport.api.request(`/files/upload/${encodeURIComponent(taskId)}`, { method: 'DELETE' })
  } catch {
    // The task expires on its own; a failed cancel must not hide the real error.
  }
}

async function uploadParts(
  transport: DriveTransport,
  file: File,
  taskId: string,
  prepared: PreparedUpload,
  options: DriveUploadOptions,
  signal: AbortSignal,
): Promise<void> {
  const partSize = prepared.partSize ?? 0
  const partCount = prepared.partCount ?? 0
  if (partSize <= 0 || partCount <= 0) {
    throw new ApiError('The drive returned an unreadable upload plan.', 502)
  }

  const uploaded = new Set(prepared.uploadedParts ?? [])
  const partBytes = (part: number) =>
    Math.max(0, Math.min(partSize, file.size - (part - 1) * partSize))
  let movedBytes = 0
  for (const part of uploaded) movedBytes += partBytes(part)

  const missing: number[] = []
  for (let part = 1; part <= partCount; part += 1) {
    if (!uploaded.has(part)) missing.push(part)
  }

  let cursor = 0
  const uploadPart = async () => {
    while (cursor < missing.length) {
      const part = missing[cursor]
      cursor += 1
      if (part === undefined) return
      const signed = await transport.api.request<PresignedPart>(
        `/files/upload/${encodeURIComponent(taskId)}/part`,
        { method: 'POST', body: { part_number: part }, signal },
      )
      const start = (part - 1) * partSize
      // Multipart part URLs are signed without a content type, so the slice
      // must not add one.
      const blob = file.slice(start, Math.min(start + partSize, file.size), '')
      await putBlob(
        signed.uploadUrl,
        blob,
        null,
        (loaded) => reportProgress(options, movedBytes + loaded, file.size),
        signal,
      )
      movedBytes += blob.size
      reportProgress(options, movedBytes, file.size)
    }
  }

  const workers = Math.min(PART_UPLOAD_CONCURRENCY, missing.length)
  await Promise.all(Array.from({ length: workers }, uploadPart))
}

async function uploadPrepared(
  transport: DriveTransport,
  file: File,
  options: DriveUploadOptions,
): Promise<DriveFile> {
  const contentType = file.type || 'application/octet-stream'
  const controller = new AbortController()
  const forwardAbort = () => controller.abort()
  if (options.signal?.aborted) controller.abort()
  else options.signal?.addEventListener('abort', forwardAbort, { once: true })
  const signal = controller.signal

  let taskId = ''
  try {
    const prepared = await transport.api.request<PreparedUpload>('/files/upload/prepare', {
      method: 'POST',
      body: {
        file_name: file.name,
        file_size: file.size,
        content_type: contentType,
        index: options.indexed !== false,
        ...(options.parentId ? { parent_id: options.parentId } : {}),
        ...(options.poolId ? { pool_id: options.poolId } : {}),
        ...(options.usage ? { usage: options.usage } : {}),
        ...(options.applicationType ? { application_type: options.applicationType } : {}),
        ...(options.description ? { description: options.description } : {}),
        ...(file.size > MULTIPART_THRESHOLD ? { multipart: true } : {}),
      },
      signal,
    })
    taskId = prepared.taskId ?? ''
    if (!taskId) throw new ApiError('The drive returned an unreadable upload task.', 502)

    if (prepared.uploadUrl) {
      await putBlob(
        prepared.uploadUrl,
        file,
        prepared.contentType || contentType,
        (loaded) => reportProgress(options, loaded, file.size),
        signal,
      )
    } else if (
      prepared.uploadId &&
      prepared.partSize &&
      prepared.partSize > 0 &&
      prepared.partCount &&
      prepared.partCount > 0
    ) {
      await uploadParts(transport, file, taskId, prepared, options, signal)
    } else {
      throw new ApiError('The drive returned an unreadable upload plan.', 502)
    }

    const completed = await transport.api.request<DriveFile>(
      `/files/upload/${encodeURIComponent(taskId)}/complete`,
      { method: 'POST', signal },
    )
    options.onProgress?.(100)
    return completed
  } catch (caught) {
    controller.abort()
    if (taskId && !options.signal?.aborted) await cancelUploadRequest(transport, taskId)
    throw caught
  } finally {
    options.signal?.removeEventListener('abort', forwardAbort)
  }
}

/**
 * Builds a native drive client for pickers and uploads. Use one client per
 * deployment and pass it to `FilePicker` and `FileUpload` through `client`.
 */
export function createDriveClient(options: DriveClientOptions = {}): DriveClient {
  const baseUrl = (options.baseUrl ?? getDriveApiBase()).trim().replace(/\/+$/, '')
  const credentials = resolveApiCredentials(baseUrl, options.credentials)
  const headerOption = options.headers
  const apiOptions: ApiClientOptions = {
    ...options,
    baseUrl,
    credentials,
  }
  const api = createApiClient(apiOptions)
  const transport: DriveTransport = {
    api,
    baseUrl,
    credentials,
    headers: headerOption,
    onUnauthorized: options.onUnauthorized,
  }

  async function upload(file: File, uploadOptions: DriveUploadOptions = {}): Promise<DriveFile> {
    try {
      return await uploadPrepared(transport, file, uploadOptions)
    } catch (caught) {
      if (uploadOptions.signal?.aborted) throw caught
      if (!canUseProxy(caught)) throw caught
      uploadOptions.onProgress?.(0)
      return uploadProxied(transport, file, uploadOptions)
    }
  }

  return {
    baseUrl,
    async list(folderId, query = {}, signal): Promise<DrivePage> {
      const path = folderId
        ? `/files/${encodeURIComponent(folderId)}/children`
        : '/files/root/children'
      const page = await api.requestPage<DriveFile>(withQuery(path, listQuery(query)), { signal })
      return { items: page.data, total: page.count }
    },
    async unindexed(query = {}, signal): Promise<DrivePage> {
      const page = await api.requestPage<DriveFile>(withQuery('/files/unindexed', listQuery(query)), {
        signal,
      })
      return { items: page.data, total: page.count }
    },
    async breadcrumb(folderId, signal): Promise<DriveBreadcrumb[]> {
      const chain = await api.request<DriveBreadcrumb[]>(
        `/files/${encodeURIComponent(folderId)}/breadcrumb`,
        { signal } satisfies ApiRequestInit,
      )
      return Array.isArray(chain) ? chain : []
    },
    file(fileId, signal) {
      return api.request<DriveFile>(`/files/${encodeURIComponent(fileId)}/info`, { signal })
    },
    upload,
    cancelUpload: (taskId) => cancelUploadRequest(transport, taskId),
  }
}

/** Upload a file through a client, throwing the same `ApiError` typing on failure. */
export async function uploadDriveFile(
  client: DriveClient,
  file: File,
  options: DriveUploadOptions = {},
): Promise<DriveFile> {
  try {
    return await client.upload(file, options)
  } catch (caught) {
    throw caught instanceof Error ? caught : new Error(uploadTaskError(caught))
  }
}
