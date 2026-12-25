import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError, createApiClient } from '../lib/api'
import { createDriveClient, getDriveApiBase } from '../lib/drive'
import { configureIsland } from '../lib/config'

const fetchMock = vi.fn<(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>>()

class FakeXHR {
  static instances: FakeXHR[] = []
  method = ''
  url = ''
  headers: Record<string, string> = {}
  withCredentials = false
  status = 200
  statusText = 'OK'
  responseText = '{}'
  body: unknown = null
  private listeners = new Map<string, Array<(event: Event) => void>>()
  upload = {
    listeners: new Map<string, Array<(event: Event) => void>>(),
    addEventListener: (type: string, callback: (event: Event) => void) => {
      const list = this.upload.listeners.get(type) ?? []
      list.push(callback)
      this.upload.listeners.set(type, list)
    },
    emitProgress: (loaded: number, total: number) => {
      for (const callback of this.upload.listeners.get('progress') ?? []) {
        callback({ lengthComputable: total > 0, loaded, total } as ProgressEvent)
      }
    },
  }

  constructor() {
    FakeXHR.instances.push(this)
  }

  open(method: string, url: string) {
    this.method = method
    this.url = url
  }

  setRequestHeader(name: string, value: string) {
    this.headers[name] = value
  }

  addEventListener(type: string, callback: (event: Event) => void) {
    const list = this.listeners.get(type) ?? []
    list.push(callback)
    this.listeners.set(type, list)
  }

  send(body: unknown) {
    this.body = body
    const handler = FakeXHR.handler
    if (handler) queueMicrotask(() => handler(this))
  }

  abort() {
    this.emit('abort')
  }

  respond(status: number, body: unknown = {}) {
    this.status = status
    this.responseText = typeof body === 'string' ? body : JSON.stringify(body)
    this.emit('load')
  }

  emit(type: string) {
    for (const callback of this.listeners.get(type) ?? []) callback(new Event(type))
  }

  static handler: ((xhr: FakeXHR) => void) | null = null
}

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  return new Response(JSON.stringify(body), { ...init, headers })
}

function callOf(index = 0) {
  const call = fetchMock.mock.calls[index]
  if (!call) throw new Error(`fetch call ${index} was not made`)
  const [input, init = {}] = call
  return { url: String(input), init, headers: new Headers(init.headers) }
}

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('XMLHttpRequest', FakeXHR)
  FakeXHR.instances = []
  FakeXHR.handler = null
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('drive client', () => {
  it('builds the gateway mount from configureIsland and allows a same-origin mount', () => {
    configureIsland({ driveBaseUrl: 'https://api.solian.app' })
    expect(getDriveApiBase()).toBe('https://api.solian.app/drive')
    configureIsland({ driveBaseUrl: 'https://api.solian.app/drive' })
    expect(getDriveApiBase()).toBe('https://api.solian.app/drive')
    configureIsland({ driveBaseUrl: '' })
    expect(getDriveApiBase()).toBe('/drive')
    expect(createDriveClient({ baseUrl: '/api/' }).baseUrl).toBe('/api')
  })

  it('lists folders with snake_case query parameters and camelizes rows', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        [
          {
            id: 'f1',
            name: 'Design',
            is_folder: true,
            parent_id: 'root',
            object: { size: 0, mime_type: 'inode/directory', has_thumbnail: false },
          },
        ],
        { headers: { 'X-Total': '7' } },
      ),
    )
    const client = createDriveClient({ baseUrl: 'https://drive.test/drive' })
    const page = await client.list('folder-1', {
      offset: 20,
      take: 10,
      query: '  hero  ',
      order: 'name',
      orderDesc: false,
      isFolder: true,
      recycled: false,
    })

    const { url, init, headers } = callOf()
    expect(url).toBe(
      'https://drive.test/drive/files/folder-1/children?take=10&offset=20&query=hero&order=name&orderDesc=false&is_folder=true&recycled=false',
    )
    expect(init.credentials).toBe('include')
    expect(headers.get('Accept')).toBe('application/json')
    expect(page.total).toBe(7)
    expect(page.items[0]).toMatchObject({
      id: 'f1',
      name: 'Design',
      isFolder: true,
      parentId: 'root',
      object: { mimeType: 'inode/directory', hasThumbnail: false },
    })
  })

  it('lists the unindexed collection, breadcrumbs and one file', async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse([{ id: 'u1', name: 'draft.pdf', is_folder: false }]))
      .mockResolvedValueOnce(
        jsonResponse([
          { id: 'a', name: 'A', parent_id: null, is_folder: true },
          { id: 'b', name: 'B', parent_id: 'a', is_folder: true },
        ]),
      )
      .mockResolvedValueOnce(jsonResponse({ id: 'u1', name: 'draft.pdf', is_folder: false }))

    const client = createDriveClient({ baseUrl: 'https://drive.test/drive' })
    const uploads = await client.unindexed({ take: 5 })
    const chain = await client.breadcrumb('b')
    const file = await client.file('u1')

    expect(uploads).toEqual({
      items: [{ id: 'u1', name: 'draft.pdf', isFolder: false }],
      total: 1,
    })
    expect(callOf(0).url).toBe('https://drive.test/drive/files/unindexed?take=5')
    expect(chain.map((crumb) => crumb.id)).toEqual(['a', 'b'])
    expect(callOf(1).url).toBe('https://drive.test/drive/files/b/breadcrumb')
    expect(file.name).toBe('draft.pdf')
    expect(callOf(2).url).toBe('https://drive.test/drive/files/u1/info')
  })
})

describe('drive upload', () => {
  it('prepares, PUTs to the signed URL and completes a direct upload', async () => {
    fetchMock
      .mockResolvedValueOnce(
        jsonResponse({
          task_id: 'task-1',
          upload_url: 'https://storage.test/put?sign=abc',
          content_type: 'text/plain',
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          id: 'file-1',
          name: 'hello.txt',
          is_folder: false,
          object: { size: 5, mime_type: 'text/plain' },
        }),
      )

    FakeXHR.handler = (xhr) => {
      xhr.upload.emitProgress(4, 5)
      xhr.respond(200)
    }

    const progress: number[] = []
    const client = createDriveClient({ baseUrl: 'https://drive.test/drive' })
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' })
    const result = await client.upload(file, {
      parentId: 'folder-9',
      indexed: false,
      onProgress: (percent) => progress.push(percent),
    })

    const prepare = callOf(0)
    expect(prepare.url).toBe('https://drive.test/drive/files/upload/prepare')
    expect(prepare.init.method).toBe('POST')
    const prepareBody = JSON.parse(String(prepare.init.body)) as Record<string, unknown>
    expect(prepareBody).toMatchObject({
      file_name: 'hello.txt',
      file_size: 5,
      content_type: 'text/plain',
      index: false,
      parent_id: 'folder-9',
    })

    const put = FakeXHR.instances[0]!
    expect(put.method).toBe('PUT')
    expect(put.url).toBe('https://storage.test/put?sign=abc')
    expect(put.withCredentials).toBe(false)
    expect(put.headers['Content-Type']).toBe('text/plain')
    expect(put.body).toBe(file)

    const complete = callOf(1)
    expect(complete.url).toBe('https://drive.test/drive/files/upload/task-1/complete')
    expect(complete.init.method).toBe('POST')

    expect(result).toMatchObject({ id: 'file-1', name: 'hello.txt', isFolder: false })
    expect(result.object?.mimeType).toBe('text/plain')
    expect(progress).toEqual([80, 100, 100])
  })

  it('falls back to the proxied form upload when the server asks for it', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        { error: 'pool cannot sign direct writes', use_proxied_upload: true },
        { status: 400, statusText: 'Bad Request' },
      ),
    )

    FakeXHR.handler = (xhr) => {
      xhr.upload.emitProgress(10, 10)
      xhr.respond(200, {
        id: 'file-2',
        name: 'brief.pdf',
        is_folder: false,
        object: { size: 4, mime_type: 'application/pdf' },
      })
    }

    const progress: number[] = []
    const client = createDriveClient({
      baseUrl: 'https://drive.test/drive',
      headers: () => ({ Authorization: 'Bearer session-token' }),
    })
    const file = new File(['data'], 'brief.pdf', { type: 'application/pdf' })
    const result = await client.upload(file, {
      parentId: 'folder-2',
      onProgress: (percent) => progress.push(percent),
    })

    const proxy = FakeXHR.instances[0]!
    expect(proxy.method).toBe('POST')
    expect(proxy.url).toBe('https://drive.test/drive/files/upload/direct')
    expect(proxy.withCredentials).toBe(true)
    expect(proxy.headers.authorization).toBe('Bearer session-token')
    expect(proxy.headers.accept).toBe('application/json')
    const form = proxy.body as FormData
    expect(form.get('file')).toBe(file)
    expect(form.get('index')).toBe('true')
    expect(form.get('parent_id')).toBe('folder-2')
    expect(result.id).toBe('file-2')
    expect(progress).toEqual([0, 100, 100])
  })

  it('does not fall back for a validation error', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ error: 'file is too large' }, { status: 400, statusText: 'Bad Request' }),
    )
    const client = createDriveClient({ baseUrl: '/api' })
    await expect(client.upload(new File(['x'], 'x.bin'))).rejects.toThrow('file is too large')
    expect(FakeXHR.instances).toHaveLength(0)
  })

  it('cancels the prepared task when PUT fails', async () => {
    fetchMock
      .mockResolvedValueOnce(
        jsonResponse({
          task_id: 'task-9',
          upload_url: 'https://storage.test/put',
          content_type: 'text/plain',
        }),
      )
      .mockResolvedValueOnce(jsonResponse({ ok: true }))
    FakeXHR.handler = (xhr) => xhr.respond(403, { error: 'storage refused' })
    const client = createDriveClient({ baseUrl: 'https://drive.test/drive' })
    await expect(
      client.upload(new File(['x'], 'x.txt', { type: 'text/plain' })),
    ).rejects.toMatchObject({ status: 403 })
    expect(callOf(1).url).toBe('https://drive.test/drive/files/upload/task-9')
    expect(callOf(1).init.method).toBe('DELETE')
  })

  it('surfaces ApiError typing from the shared client', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    const client = createApiClient({ baseUrl: 'https://api.solian.app' })
    const caught = await client.request('/me').catch((error: unknown) => error)
    expect(caught).toBeInstanceOf(ApiError)
    expect((caught as ApiError).status).toBe(0)
    expect((caught as ApiError).code).toBe('NETWORK_ERROR')
  })
})
