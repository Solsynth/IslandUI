import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import FilePicker from '../components/FilePicker.vue'
import type { DriveClient, DriveFile, DriveListQuery } from '../types/drive'
import type { FilePickerLabels, FilePickerOptions, PickedFile } from '../types/picker'
import {
  driveFileGroup,
  driveFileIsPublic,
  driveFileKind,
  driveFileMime,
  driveFileSize,
  formatBytes,
  isFileSelectable,
  normalizePickerOptions,
  pickerAcceptAttribute,
  toFileAttachment,
} from '../lib/driveFiles'

const folder: DriveFile = {
  id: 'folder-1',
  name: 'Design',
  isFolder: true,
  parentId: null,
  object: { size: 0, mimeType: 'inode/directory' },
  permissionStatus: { visibility: 'private' },
}

const hero: DriveFile = {
  id: 'img-1',
  name: 'hero.png',
  isFolder: false,
  parentId: null,
  object: { size: 240_000, mimeType: 'image/png', hasThumbnail: true },
  permissionStatus: { visibility: 'public' },
}

const notes: DriveFile = {
  id: 'txt-1',
  name: 'notes.txt',
  isFolder: false,
  parentId: null,
  object: { size: 1_200, mimeType: 'text/plain' },
  permissionStatus: { visibility: 'private' },
}

const logo: DriveFile = {
  id: 'img-2',
  name: 'logo.webp',
  isFolder: false,
  parentId: 'folder-1',
  object: { size: 5_000, mimeType: 'image/webp' },
  permissionStatus: { visibility: 'private' },
}

function makeClient() {
  const uploaded: DriveFile[] = []
  const list = vi.fn(async (folderId: string | null, query?: DriveListQuery) => {
    if (folderId === 'folder-1') {
      const items = [logo, ...uploaded.filter((file) => file.indexed !== false && file.parentId === 'folder-1')]
      return { items, total: items.length }
    }
    if (folderId === null) {
      let items = [folder, hero, notes, ...uploaded.filter((file) => file.indexed !== false && file.parentId === null)]
      if (query?.query) {
        const term = query.query.toLowerCase()
        items = items.filter((file) => file.name.toLowerCase().includes(term))
      }
      return { items, total: items.length }
    }
    return { items: [], total: 0 }
  })
  const unindexed = vi.fn(async (query?: DriveListQuery) => {
    let items = uploaded.filter((file) => file.indexed === false)
    if (query?.query) {
      const term = query.query.toLowerCase()
      items = items.filter((file) => file.name.toLowerCase().includes(term))
    }
    return { items, total: items.length }
  })
  const breadcrumb = vi.fn(async (folderId: string) => [
    { id: folderId, name: folderId === 'folder-1' ? 'Design' : folderId, parentId: null, isFolder: true },
  ])
  const upload = vi.fn(async (file: File, options?: { parentId?: string | null; indexed?: boolean; onProgress?: (percent: number) => void }) => {
    options?.onProgress?.(100)
    const row: DriveFile = {
      id: `uploaded-${uploaded.length + 1}`,
      name: file.name,
      isFolder: false,
      parentId: options?.parentId ?? null,
      indexed: options?.indexed !== false,
      object: { size: file.size, mimeType: file.type || 'application/octet-stream' },
      permissionStatus: { visibility: 'private' },
    }
    uploaded.push(row)
    return row
  })

  const client: DriveClient = {
    baseUrl: 'https://drive.test/drive',
    list,
    unindexed,
    breadcrumb,
    file: async () => hero,
    upload,
    cancelUpload: async () => undefined,
  }
  return { client, list, unindexed, breadcrumb, upload, uploaded }
}

async function mountPicker(options?: FilePickerOptions, labels?: Partial<FilePickerLabels>) {
  const fake = makeClient()
  const wrapper = mount(FilePicker, {
    props: { open: true, client: fake.client, options, labels },
    attachTo: document.body,
  })
  await flushPromises()
  return { wrapper, ...fake }
}

function inputFile(name: string, type = 'application/pdf', body = 'content') {
  return new File([body], name, { type })
}

async function chooseFiles(wrapper: ReturnType<typeof mount>, files: File[]) {
  const input = wrapper.find('input[type="file"]')
  Object.defineProperty(input.element, 'files', { value: files, configurable: true })
  await input.trigger('change')
  await flushPromises()
}

describe('drive file helpers', () => {
  it('normalizes picker options and derives the accept attribute', () => {
    const options = normalizePickerOptions({
      extensions: ['.PNG', ' jpg '],
      mimeTypes: ['image/*'],
      title: '  Cover  ',
      startFolderId: ' ',
      allowUnindexed: false,
    })
    expect(options).toMatchObject({
      view: 'files',
      multiple: false,
      extensions: ['png', 'jpg'],
      mimeTypes: ['image/*'],
      title: 'Cover',
      startFolderId: null,
      allowUnindexed: false,
      pageSize: 100,
    })
    expect(pickerAcceptAttribute(options)).toBe('image/*,.png,.jpg')
  })

  it('classifies, filters and formats drive files', () => {
    expect(driveFileGroup(folder)).toBe('folder')
    expect(driveFileGroup(hero)).toBe('image')
    expect(driveFileKind(notes)).toEqual({ group: 'document', label: 'TXT' })
    expect(driveFileMime(hero)).toBe('image/png')
    expect(driveFileMime({ id: 'x', name: 'archive.zip', isFolder: false })).toBe('application/zip')
    expect(driveFileSize(hero)).toBe(240_000)
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(1024)).toBe('1 KB')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(5 * 1024 * 1024)).toBe('5 MB')
    expect(driveFileIsPublic(hero)).toBe(true)
    expect(driveFileIsPublic(notes)).toBe(false)
    expect(toFileAttachment(hero)).toMatchObject({
      id: 'img-1',
      name: 'hero.png',
      mimeType: 'image/png',
      hasThumbnail: true,
    })

    const filesOnly = normalizePickerOptions({ mimeTypes: ['image/*'] })
    expect(isFileSelectable(folder, filesOnly)).toBe(false)
    expect(isFileSelectable(hero, filesOnly)).toBe(true)
    expect(isFileSelectable(notes, filesOnly)).toBe(false)
    expect(isFileSelectable(folder, normalizePickerOptions({ view: 'folders' }))).toBe(true)
    expect(isFileSelectable(hero, normalizePickerOptions({ view: 'folders' }))).toBe(false)
    expect(isFileSelectable(folder, normalizePickerOptions({ view: 'any' }))).toBe(true)
    expect(isFileSelectable(notes, normalizePickerOptions({ extensions: ['txt'] }))).toBe(true)
    expect(isFileSelectable(notes, normalizePickerOptions({ kinds: ['image'] }))).toBe(false)
  })
})

describe('FilePicker', () => {
  it('browses folders, filters unaccepted files and emits the picked row', async () => {
    const { wrapper, list, breadcrumb } = await mountPicker(
      { mimeTypes: ['image/*'], multiple: false },
      { title: 'Attach a cover', cancel: 'Dismiss' },
    )

    expect(wrapper.find('dialog').exists()).toBe(true)
    expect(wrapper.find('.file-picker-title').text()).toBe('Attach a cover')
    expect(wrapper.find('.file-picker-actions .btn-ghost').text()).toBe('Dismiss')

    const rows = wrapper.findAll('.file-picker-row')
    expect(rows.map((row) => row.find('.file-picker-name').text())).toEqual([
      'Design',
      'hero.png',
      'notes.txt',
    ])
    expect(rows[2]!.classes()).toContain('is-dimmed')

    // A rejected row cannot be selected and leaves the footer action disabled.
    await rows[2]!.trigger('click')
    expect(wrapper.find('.file-picker-actions .btn-primary').attributes('disabled')).toBeDefined()

    await rows[0]!.trigger('click')
    await flushPromises()
    expect(list).toHaveBeenCalledWith('folder-1', expect.objectContaining({ take: 100 }))
    expect(breadcrumb).toHaveBeenCalledWith('folder-1')
    expect(wrapper.find('.file-picker-crumbs').text()).toContain('My Drive')
    expect(wrapper.find('.file-picker-crumbs').text()).toContain('Design')
    expect(wrapper.findAll('.file-picker-row').map((row) => row.find('.file-picker-name').text())).toEqual([
      'logo.webp',
    ])

    const imageRow = wrapper.findAll('.file-picker-row')[0]!
    await imageRow.trigger('click')
    expect(imageRow.classes()).toContain('is-chosen')
    expect(wrapper.find('.file-picker-summary').text()).toBe('1 selected')

    await wrapper.find('.file-picker-actions .btn-primary').trigger('click')
    const picked = wrapper.emitted('picked')!.at(-1)![0] as PickedFile[]
    expect(picked).toHaveLength(1)
    expect(picked[0]).toMatchObject({
      id: 'img-2',
      name: 'logo.webp',
      isFolder: false,
      mimeType: 'image/webp',
      size: 5_000,
      extension: 'webp',
      parentId: 'folder-1',
      isPublic: false,
    })
    expect(picked[0]!.file.id).toBe('img-2')
    expect(wrapper.emitted('update:open')!.at(-1)).toEqual([false])
    wrapper.unmount()
  })

  it('keeps a multiple selection across folder navigation', async () => {
    const { wrapper } = await mountPicker({ multiple: true, mimeTypes: ['image/*'] })
    const rows = wrapper.findAll('.file-picker-row')
    await rows[1]!.trigger('click')
    await rows[0]!.trigger('click')
    await flushPromises()
    await wrapper.findAll('.file-picker-row')[0]!.trigger('click')

    expect(wrapper.find('.file-picker-summary').text()).toBe('2 selected')
    await wrapper.find('.file-picker-actions .btn-primary').trigger('click')
    const picked = wrapper.emitted('picked')!.at(-1)![0] as PickedFile[]
    expect(picked.map((file) => file.id)).toEqual(['img-1', 'img-2'])
    wrapper.unmount()
  })

  it('uploads into the unindexed collection and selects the new row', async () => {
    const { wrapper, upload, unindexed } = await mountPicker({ upload: true, multiple: true })
    await wrapper.findAll('.file-picker-tab')[1]!.trigger('click')
    await flushPromises()
    expect(unindexed).toHaveBeenCalled()

    await chooseFiles(wrapper, [inputFile('brief.pdf')])

    expect(upload).toHaveBeenCalledWith(
      expect.any(File),
      expect.objectContaining({ indexed: false, parentId: null }),
    )
    expect(wrapper.findAll('.file-picker-row')).toHaveLength(1)
    const row = wrapper.find('.file-picker-row')
    expect(row.find('.file-picker-name').text()).toBe('brief.pdf')
    expect(row.find('.file-picker-new').exists()).toBe(true)
    expect(row.classes()).toContain('is-chosen')
    expect(wrapper.find('.file-picker-summary').text()).toBe('1 selected')
    wrapper.unmount()
  })

  it('uploads into the folder currently open in the Drive tab', async () => {
    const { wrapper, upload } = await mountPicker({ upload: true, multiple: false })
    await wrapper.findAll('.file-picker-row')[0]!.trigger('click')
    await flushPromises()
    await chooseFiles(wrapper, [inputFile('mark.svg', 'image/svg+xml')])

    expect(upload).toHaveBeenCalledWith(
      expect.any(File),
      expect.objectContaining({ indexed: true, parentId: 'folder-1' }),
    )
    const row = wrapper.findAll('.file-picker-row').find((entry) => entry.text().includes('mark.svg'))
    expect(row).toBeDefined()
    expect(row!.classes()).toContain('is-chosen')
    wrapper.unmount()
  })

  it('closes through Escape/cancel and emits the cancellation', async () => {
    const { wrapper } = await mountPicker()
    await wrapper.find('dialog').trigger('cancel')
    expect(wrapper.emitted('cancelled')).toHaveLength(1)
    expect(wrapper.emitted('update:open')!.at(-1)).toEqual([false])
    wrapper.unmount()
  })

  it('does not query the drive until opened, and ignores equivalent option objects', async () => {
    const fake = makeClient()
    const wrapper = mount(FilePicker, {
      props: { open: false, client: fake.client, options: { mimeTypes: ['image/*'] } },
      attachTo: document.body,
    })
    await flushPromises()
    expect(fake.list).not.toHaveBeenCalled()

    await wrapper.setProps({ open: true })
    await flushPromises()
    expect(fake.list).toHaveBeenCalledTimes(1)

    await wrapper.find('.file-picker-search input').setValue('hero')
    await wrapper.setProps({ options: { mimeTypes: ['image/*'] } })
    await flushPromises()
    expect((wrapper.find('.file-picker-search input').element as HTMLInputElement).value).toBe('hero')
    wrapper.unmount()
  })
})
