import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import FileUpload from '../components/FileUpload.vue'
import { useFileUploads } from '../lib/upload'
import type { DriveClient, DriveFile, DriveUploadOptions } from '../types/drive'

const uploadedFile: DriveFile = {
  id: 'file-1',
  name: 'photo.png',
  isFolder: false,
  object: { size: 5, mimeType: 'image/png' },
}

function makeClient(upload: DriveClient['upload']): DriveClient {
  return {
    baseUrl: 'https://drive.test/drive',
    list: async () => ({ items: [], total: 0 }),
    unindexed: async () => ({ items: [], total: 0 }),
    breadcrumb: async () => [],
    file: async () => uploadedFile,
    upload,
    cancelUpload: async () => undefined,
  }
}

function file(name: string, body = 'hello', type = 'text/plain') {
  return new File([body], name, { type })
}

async function pickWithInput(wrapper: ReturnType<typeof mount>, files: File[]) {
  const input = wrapper.find('input[type="file"]')
  Object.defineProperty(input.element, 'files', { value: files, configurable: true })
  await input.trigger('change')
}

describe('FileUpload', () => {
  it('uploads a chosen file, reports progress and emits the committed row', async () => {
    const gate = Promise.withResolvers<DriveFile>()
    const upload = vi.fn((_file: File, options?: DriveUploadOptions) => {
      options?.onProgress?.(35)
      return gate.promise
    })
    const wrapper = mount(FileUpload, {
      props: { client: makeClient(upload) },
      attachTo: document.body,
    })

    await pickWithInput(wrapper, [file('photo.png', 'hello', 'image/png')])
    await nextTick()

    expect(upload).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.file-upload-task-name').text()).toBe('photo.png')
    expect(wrapper.find('.file-upload-meter').attributes('aria-valuenow')).toBe('35')
    expect(wrapper.text()).toContain('Uploading 35%')
    expect(wrapper.emitted('update:busy')!.at(-1)).toEqual([true])

    gate.resolve(uploadedFile)
    await flushPromises()

    expect(wrapper.emitted('uploaded')![0]![0]).toMatchObject({ id: 'file-1', name: 'photo.png' })
    expect(wrapper.text()).toContain('Uploaded')
    expect(wrapper.emitted('update:busy')!.at(-1)).toEqual([false])
    wrapper.unmount()
  })

  it('rejects files outside accept or maxSize before uploading', async () => {
    const upload = vi.fn(async () => uploadedFile)
    const wrapper = mount(FileUpload, {
      props: { client: makeClient(upload), accept: '.png', maxSize: 10 },
      attachTo: document.body,
    })

    await pickWithInput(wrapper, [file('notes.txt')])
    await nextTick()
    await pickWithInput(wrapper, [file('big.png', '12345678901', 'image/png')])
    await nextTick()

    expect(upload).not.toHaveBeenCalled()
    expect(wrapper.emitted('error')).toHaveLength(2)
    expect(wrapper.emitted('error')![0]![0]).toBe('notes.txt is not an accepted file type.')
    expect(wrapper.emitted('error')![1]![0]).toBe('big.png is too large.')
    wrapper.unmount()
  })

  it('accepts dropped files', async () => {
    const upload = vi.fn(async () => uploadedFile)
    const wrapper = mount(FileUpload, {
      props: { client: makeClient(upload) },
      attachTo: document.body,
    })

    const drop = new Event('drop', { bubbles: true, cancelable: true })
    Object.defineProperty(drop, 'dataTransfer', {
      value: { files: [file('photo.png', 'hello', 'image/png')], types: ['Files'] },
    })
    wrapper.element.dispatchEvent(drop)
    await flushPromises()

    expect(upload).toHaveBeenCalledTimes(1)
    expect(wrapper.emitted('uploaded')).toHaveLength(1)
    wrapper.unmount()
  })
})

describe('useFileUploads', () => {
  it('runs at most the concurrency limit, cancels queued work and retries failures', async () => {
    const pending: Array<{
      file: File
      resolve: (file: DriveFile) => void
      reject: (error: Error) => void
    }> = []
    const upload = vi.fn((entry: File) => {
      const deferred = Promise.withResolvers<DriveFile>()
      pending.push({ file: entry, resolve: deferred.resolve, reject: deferred.reject })
      return deferred.promise
    })
    const onUploaded = vi.fn()
    const onFailed = vi.fn()
    const queue = useFileUploads({
      client: makeClient(upload),
      concurrency: 2,
      onUploaded,
      onFailed,
    })

    const ids = queue.enqueue([file('a.txt'), file('b.txt'), file('c.txt')])
    await nextTick()
    expect(upload).toHaveBeenCalledTimes(2)
    expect(queue.tasks.value.map((task) => task.status)).toEqual([
      'uploading',
      'uploading',
      'queued',
    ])

    queue.cancel(ids[2]!)
    expect(queue.tasks.value[2]!.status).toBe('cancelled')

    pending[0]!.reject(new Error('No space left'))
    await flushPromises()
    expect(queue.tasks.value[0]!.status).toBe('error')
    expect(queue.tasks.value[0]!.error).toBe('No space left')
    expect(onFailed).toHaveBeenCalledTimes(1)

    queue.retry(ids[0]!)
    await nextTick()
    expect(upload).toHaveBeenCalledTimes(3)
    pending[2]!.resolve({ ...uploadedFile, id: 'file-a', name: 'a.txt' })
    pending[1]!.resolve({ ...uploadedFile, id: 'file-b', name: 'b.txt' })
    await flushPromises()

    expect(queue.tasks.value[0]!.status).toBe('done')
    expect(queue.tasks.value[1]!.status).toBe('done')
    expect(onUploaded).toHaveBeenCalledTimes(2)
    expect(queue.busy.value).toBe(false)

    queue.clearFinished()
    expect(queue.tasks.value).toHaveLength(0)
  })
})
