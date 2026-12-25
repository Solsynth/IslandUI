/**
 * Headless upload queue shared by `FileUpload` and available to apps that
 * need their own controls.
 *
 * Files wait in a small queue (two concurrent transfers by default), report
 * progress through `DriveClient.upload`, and can be cancelled, retried, or
 * dismissed. The queue owns the `File` objects for retries; callers only see
 * plain task snapshots.
 */

import { computed, ref } from 'vue'

import type { DriveClient, DriveFile, DriveUploadOptions } from '../types/drive'
import type { FileUploadStatus, FileUploadTask } from '../types/upload'

type ValueOrGetter<T> = T | (() => T)

function readValue<T>(value: ValueOrGetter<T> | undefined): T | undefined {
  if (typeof value === 'function') return (value as () => T)()
  return value
}

export interface UseFileUploadsOptions {
  client: DriveClient | (() => DriveClient)
  /** Target folder; defaults to the drive root. */
  parentId?: string | null | (() => string | null)
  /** Join the drive folder tree (default true) or stay unindexed. */
  indexed?: boolean | (() => boolean)
  poolId?: string | (() => string | undefined)
  usage?: string | (() => string | undefined)
  applicationType?: string | (() => string | undefined)
  /** Concurrent transfers; defaults to 2. */
  concurrency?: number
  /** Return a human message to reject a file before any bytes move. */
  validate?: (file: File) => string | null
  onUploaded?: (file: DriveFile, task: FileUploadTask) => void
  onFailed?: (message: string, file: File, task: FileUploadTask) => void
}

interface QueuedEntry {
  file: File
  parentId: string | null
  indexed: boolean
  poolId?: string
  usage?: string
  applicationType?: string
}

const DEFAULT_CONCURRENCY = 2

/** Builds a reactive upload queue. Call once per upload surface. */
export function useFileUploads(options: UseFileUploadsOptions) {
  const tasks = ref<FileUploadTask[]>([])
  const controllers = new Map<string, AbortController>()
  const entries = new Map<string, QueuedEntry>()
  const queue: string[] = []
  let running = 0
  let nextId = 1

  const active = computed(() =>
    tasks.value.filter((task) => task.status === 'queued' || task.status === 'uploading'),
  )
  const activeCount = computed(() => active.value.length)
  const busy = computed(() => active.value.length > 0)
  const overallProgress = computed(() => {
    const list = active.value
    if (list.length === 0) return 0
    return Math.round(list.reduce((sum, task) => sum + task.progress, 0) / list.length)
  })

  function patch(id: string, change: Partial<FileUploadTask>): FileUploadTask | undefined {
    const index = tasks.value.findIndex((task) => task.id === id)
    if (index < 0) return undefined
    const next = { ...tasks.value[index]!, ...change }
    tasks.value[index] = next
    return next
  }

  function snapshot(id: string): FileUploadTask | undefined {
    return tasks.value.find((task) => task.id === id)
  }

  function failValidation(id: string, file: File, message: string): FileUploadTask {
    const task: FileUploadTask = {
      id,
      name: file.name,
      size: file.size,
      progress: 0,
      status: 'error',
      error: message,
      retryable: false,
    }
    tasks.value = [...tasks.value, task]
    options.onFailed?.(message, file, task)
    return task
  }

  function client(): DriveClient {
    return typeof options.client === 'function' ? options.client() : options.client
  }

  function pump() {
    const limit = Math.max(1, options.concurrency ?? DEFAULT_CONCURRENCY)
    while (running < limit && queue.length > 0) {
      const id = queue.shift()
      if (!id) return
      if (!entries.has(id)) continue
      running += 1
      void run(id).finally(() => {
        running -= 1
        pump()
      })
    }
  }

  async function run(id: string) {
    const entry = entries.get(id)
    if (!entry) return
    const controller = new AbortController()
    controllers.set(id, controller)
    patch(id, { status: 'uploading', progress: 0, error: '' })

    const uploadOptions: DriveUploadOptions = {
      parentId: entry.parentId,
      indexed: entry.indexed,
      poolId: entry.poolId,
      usage: entry.usage,
      applicationType: entry.applicationType,
      signal: controller.signal,
      onProgress: (percent) => patch(id, { progress: percent }),
    }

    try {
      const result = await client().upload(entry.file, uploadOptions)
      const task = patch(id, { status: 'done', progress: 100, result, error: '' })
      entries.delete(id)
      if (task) options.onUploaded?.(result, task)
    } catch (caught) {
      if (controller.signal.aborted) {
        patch(id, { status: 'cancelled', error: '' })
        return
      }
      const message =
        caught instanceof Error && caught.message ? caught.message : 'The upload failed.'
      const task = patch(id, { status: 'error', error: message })
      if (task) options.onFailed?.(message, entry.file, task)
    } finally {
      controllers.delete(id)
    }
  }

  function enqueue(files: File[]): string[] {
    const ids: string[] = []
    const resolvedParent = readValue(options.parentId) ?? null
    const resolvedIndexed = readValue(options.indexed) !== false
    const resolvedPool = readValue(options.poolId)
    const resolvedUsage = readValue(options.usage)
    const resolvedApp = readValue(options.applicationType)

    for (const file of files) {
      const id = `upload-${nextId++}`
      ids.push(id)
      const validationError = options.validate?.(file)
      if (validationError) {
        failValidation(id, file, validationError)
        continue
      }
      tasks.value = [
        ...tasks.value,
        {
          id,
          name: file.name,
          size: file.size,
          progress: 0,
          status: 'queued',
          error: '',
        },
      ]
      entries.set(id, {
        file,
        parentId: resolvedParent,
        indexed: resolvedIndexed,
        poolId: resolvedPool,
        usage: resolvedUsage,
        applicationType: resolvedApp,
      })
      queue.push(id)
    }
    if (queue.length > 0) pump()
    return ids
  }

  function cancel(id: string) {
    const task = snapshot(id)
    if (!task) return
    if (task.status === 'queued') {
      const index = queue.indexOf(id)
      if (index >= 0) queue.splice(index, 1)
      patch(id, { status: 'cancelled', error: '' })
      return
    }
    if (task.status === 'uploading') controllers.get(id)?.abort()
  }

  function retry(id: string) {
    const task = snapshot(id)
    const entry = entries.get(id)
    if (!task || !entry) return
    if (task.retryable === false) return
    if (task.status !== 'error' && task.status !== 'cancelled') return
    const validationError = options.validate?.(entry.file)
    if (validationError) {
      const next = patch(id, { status: 'error', error: validationError })
      if (next) options.onFailed?.(validationError, entry.file, next)
      return
    }
    patch(id, { status: 'queued', progress: 0, error: '', result: undefined })
    if (!queue.includes(id)) queue.push(id)
    pump()
  }

  function remove(id: string) {
    cancel(id)
    controllers.get(id)?.abort()
    entries.delete(id)
    const queuedIndex = queue.indexOf(id)
    if (queuedIndex >= 0) queue.splice(queuedIndex, 1)
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  function clearFinished() {
    const finished = new Set<FileUploadStatus>(['done', 'error', 'cancelled'])
    tasks.value = tasks.value.filter((task) => !finished.has(task.status))
  }

  function reset() {
    for (const controller of controllers.values()) controller.abort()
    controllers.clear()
    entries.clear()
    queue.length = 0
    running = 0
    tasks.value = []
  }

  return {
    tasks,
    active,
    activeCount,
    busy,
    overallProgress,
    enqueue,
    cancel,
    retry,
    remove,
    clearFinished,
    reset,
  }
}
