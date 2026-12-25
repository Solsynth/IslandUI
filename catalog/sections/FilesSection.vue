<script setup lang="ts">
import { ref } from 'vue'
import { Folder16 } from '@carbon/icons-vue'

import { FilePicker, FileUpload, formatBytes } from '../../src'
import type {
  DriveClient,
  DriveFile,
  DriveListQuery,
  DriveUploadOptions,
  FilePickerOptions,
  PickedFile,
} from '../../src'
import SpecEntry from '../components/SpecEntry.vue'

const stamp = '2026-12-24T10:00:00Z'

const imagesFolder: DriveFile = {
  id: 'demo-folder-images',
  name: 'Images',
  isFolder: true,
  parentId: null,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 0, mimeType: 'inode/directory' },
  permissionStatus: { visibility: 'private' },
}

const docsFolder: DriveFile = {
  id: 'demo-folder-docs',
  name: 'Docs',
  isFolder: true,
  parentId: null,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 0, mimeType: 'inode/directory' },
  permissionStatus: { visibility: 'private' },
}

const heroFile: DriveFile = {
  id: 'demo-hero',
  name: 'aurora-ridge.png',
  isFolder: false,
  parentId: null,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 240_000, mimeType: 'image/png', hasThumbnail: true },
  permissionStatus: { visibility: 'public' },
}

const notesFile: DriveFile = {
  id: 'demo-notes',
  name: 'release-notes.txt',
  isFolder: false,
  parentId: null,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 1_200, mimeType: 'text/plain' },
  permissionStatus: { visibility: 'private' },
}

const logoFile: DriveFile = {
  id: 'demo-logo',
  name: 'island-mark.webp',
  isFolder: false,
  parentId: imagesFolder.id,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 8_400, mimeType: 'image/webp', hasThumbnail: true },
  permissionStatus: { visibility: 'private' },
}

const coverFile: DriveFile = {
  id: 'demo-cover',
  name: 'cover-photo.jpg',
  isFolder: false,
  parentId: imagesFolder.id,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 512_000, mimeType: 'image/jpeg', hasThumbnail: true },
  permissionStatus: { visibility: 'private' },
}

const handbookFile: DriveFile = {
  id: 'demo-handbook',
  name: 'handbook.pdf',
  isFolder: false,
  parentId: docsFolder.id,
  createdAt: stamp,
  updatedAt: stamp,
  object: { size: 1_800_000, mimeType: 'application/pdf' },
  permissionStatus: { visibility: 'public' },
}

const tree: Record<string, DriveFile[]> = {
  '': [imagesFolder, docsFolder, heroFile, notesFile],
  [imagesFolder.id]: [logoFile, coverFile],
  [docsFolder.id]: [handbookFile],
}

const uploaded: DriveFile[] = []
let uploadCount = 0

function delay(ms: number) {
  const { promise, resolve } = Promise.withResolvers<void>()
  window.setTimeout(resolve, ms)
  return promise
}

function matching(items: DriveFile[], query?: DriveListQuery): DriveFile[] {
  const term = query?.query?.trim().toLowerCase()
  if (!term) return items
  return items.filter((file) => file.name.toLowerCase().includes(term))
}

const demoClient: DriveClient = {
  baseUrl: 'https://api.solian.app/drive',
  async list(folderId, query) {
    const key = folderId ?? ''
    const base = [...(tree[key] ?? [])]
    if (key === '') base.push(...uploaded.filter((file) => file.indexed !== false && (file.parentId ?? '') === ''))
    else base.push(...uploaded.filter((file) => file.indexed !== false && file.parentId === key))
    const items = matching(base, query)
    return { items, total: items.length }
  },
  async unindexed(query) {
    const items = matching(
      uploaded.filter((file) => file.indexed === false),
      query,
    )
    return { items, total: items.length }
  },
  async breadcrumb(folderId) {
    const folder = Object.values(tree)
      .flat()
      .find((file) => file.id === folderId)
    return folder ? [{ id: folder.id, name: folder.name, parentId: null, isFolder: true }] : []
  },
  async file(fileId) {
    const file = [...Object.values(tree).flat(), ...uploaded].find((entry) => entry.id === fileId)
    if (!file) throw new Error('This demo file is not in the mock drive.')
    return file
  },
  async upload(file: File, options?: DriveUploadOptions) {
    for (const percent of [15, 35, 60, 85]) {
      if (options?.signal?.aborted) throw new DOMException('The upload was cancelled.', 'AbortError')
      options?.onProgress?.(percent)
      await delay(110)
    }
    if (options?.signal?.aborted) throw new DOMException('The upload was cancelled.', 'AbortError')
    uploadCount += 1
    const row: DriveFile = {
      id: `demo-upload-${uploadCount}`,
      name: file.name,
      isFolder: false,
      parentId: options?.parentId ?? null,
      indexed: options?.indexed !== false,
      createdAt: stamp,
      updatedAt: stamp,
      object: { size: file.size, mimeType: file.type || 'application/octet-stream' },
      permissionStatus: { visibility: 'private' },
    }
    uploaded.push(row)
    options?.onProgress?.(100)
    return row
  },
  async cancelUpload() {
    // The mock upload checks the abort signal on every progress tick.
  },
}

const pickerOptions: FilePickerOptions = {
  view: 'files',
  multiple: true,
  mimeTypes: ['image/*', 'application/pdf'],
  upload: true,
  title: 'Choose artwork',
  description: 'Pick images or PDFs from the demo drive. Notes stay visible but cannot be chosen.',
}

const pickerOpen = ref(false)
const picked = ref<PickedFile[]>([])
const uploadLog = ref<DriveFile[]>([])

function openPicker() {
  picked.value = []
  pickerOpen.value = true
}

function onPicked(files: PickedFile[]) {
  picked.value = files
}

function onUploaded(file: DriveFile) {
  uploadLog.value = [file, ...uploadLog.value].slice(0, 4)
}

const propRows = [
  ['createDriveClient', 'baseUrl?, headers?, credentials?, onUnauthorized?', 'DriveClientOptions', 'configured /drive mount', 'One transport shared by every picker and uploader on a page. `headers` may be a function for a rotating bearer token.'],
  ['FilePicker', 'open', 'boolean (v-model:open)', 'false', 'Controls the native modal dialog. Emits update:open when closed, picked or cancelled.'],
  ['FilePicker', 'client', 'DriveClient', 'createDriveClient()', 'Omit to follow configureIsland({ driveBaseUrl }); pass one client to share it.'],
  ['FilePicker', 'options', 'FilePickerOptions', '{}', 'view (files|folders|any), multiple, mimeTypes, kinds, extensions, startFolderId, upload, allowUnindexed, title, description, emptyHint, pageSize.'],
  ['FilePicker', 'labels', 'Partial<FilePickerLabels>', 'English defaults', 'Every visible string, including kind labels and error copy. Tokens {name}, {folder}, {query}, {n}, {percent} are interpolated.'],
  ['FilePicker', 'events', 'picked, cancelled, error, update:open', '—', 'picked carries PickedFile[]: id, name, mimeType, size, extension, kind, parentId, isPublic and the untouched DriveFile as file.'],
  ['FileUpload', 'client, parentId?, indexed?', 'DriveClient, string|null, boolean', 'default client, null, true', 'indexed=false sends to the flat unindexed collection; default uploads into the drive tree.'],
  ['FileUpload', 'multiple, accept, maxSize', 'boolean, string, number', 'true, "", —', 'accept and maxSize are checked before any bytes move; rejections land as failed rows.'],
  ['FileUpload', 'variant, showQueue, labels', "dropzone|button, boolean, Partial<FileUploadLabels>", 'dropzone, true, English', 'Dropzone for panels/forms; button for toolbars. Queue shows progress, cancel, retry and clear finished.'],
  ['FileUpload', 'events', 'uploaded, error, update:busy', '—', 'uploaded fires per committed DriveFile; error carries the sentence and the rejected File; update:busy tracks active work.'],
  ['useFileUploads', 'client, parentId?, indexed?, concurrency?, validate?, callbacks', 'options object', 'concurrency 2', 'Headless queue for custom controls: tasks, busy, enqueue, cancel, retry, remove, clearFinished, reset.'],
] as const
</script>

<template>
  <!-- 17 Files -->
  <section id="files" class="cat-section" data-nav>
    <header class="cat-section-head">
      <span class="cat-section-num">17</span>
      <div>
        <h2>Files</h2>
        <p class="cat-section-lede">
          A native picker and uploader that speak to the drive API directly. No iframe, no
          postMessage handshake and no second stylesheet: the dialog is the same sheet as every
          other overlay, and the uploader shares the theme tokens beside it.
        </p>
      </div>
    </header>

    <SpecEntry
      mark="17.1"
      title="FilePicker"
      note="A native dialog browsing the drive tree. Folders open in place, the search is scoped to the open folder, a selection survives navigation, and accepted rules dim or hide what the app cannot take. The Uploads tab keeps picker uploads out of the user's folder tree. Try the demo: pick an image, then pick another from inside Images."
    >
      <div class="cat-stage cat-stack">
        <div class="well flex flex-wrap items-center gap-3 p-4">
          <button type="button" class="btn btn-primary btn-sm gap-1.5" @click="openPicker">
            <Folder16 class="size-3.5" aria-hidden="true" />
            Open file picker
          </button>
          <p class="voice" style="margin: 0">
            mimeTypes image/* and application/pdf, multiple selection, upload enabled.
          </p>
        </div>

        <div v-if="picked.length" class="note note-quiet">
          <p style="margin: 0; font-weight: 600">Picked {{ picked.length }}</p>
          <ul style="margin: 6px 0 0; padding-left: 16px">
            <li v-for="file in picked" :key="file.id">
              {{ file.name }} ({{ file.kind }}, {{ formatBytes(file.size) }}, {{ file.isPublic ? 'public' : 'private' }})
            </li>
          </ul>
        </div>
        <p v-else class="voice" style="margin: 0">
          Nothing picked yet. The demo drive is in memory, so every folder, filter and upload is
          safe to try.
        </p>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="17.2"
      title="FileUpload"
      note="The drop target and queue in one component. Files upload straight to the drive with per-file progress, cancel, retry and clear-finished controls; validation runs before any bytes move. variant 'button' swaps the dropzone for a compact toolbar trigger."
    >
      <div class="cat-stage cat-stack">
        <div class="well p-4">
          <FileUpload
            :client="demoClient"
            :accept="'image/*,application/pdf'"
            @uploaded="onUploaded"
          />
        </div>
        <div class="well flex flex-wrap items-center gap-3 p-4">
          <FileUpload
            :client="demoClient"
            variant="button"
            :multiple="false"
            accept=".txt,.md"
            @uploaded="onUploaded"
          />
          <span class="text-2xs text-faint">Compact toolbar trigger: variant="button"</span>
        </div>
        <div v-if="uploadLog.length" class="note note-quiet">
          <p style="margin: 0; font-weight: 600">Uploaded to the demo drive</p>
          <ul style="margin: 6px 0 0; padding-left: 16px">
            <li v-for="file in uploadLog" :key="file.id">
              {{ file.name }} → {{ file.id }}
            </li>
          </ul>
        </div>
        <p class="voice" style="margin: 0">
          Uploads use the same client as the picker above, so a file uploaded here appears the next
          time the picker opens.
        </p>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="17.3"
      title="Props and replacement notes"
      note="Replace an app's iframe picker with one FilePicker bound to a createDriveClient(). Apps that only need an upload button no longer need a thumbnails/download helper or a page of upload math."
    >
      <div class="cat-table-scroll">
        <table class="ledger cat-ledger-start">
          <thead>
            <tr>
              <th scope="col">Export</th>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in propRows" :key="`${row[0]}-${row[1]}`">
              <td><code class="font-mono text-[11.5px] text-base-content">{{ row[0] }}</code></td>
              <td><code class="font-mono text-[11.5px] text-dim">{{ row[1] }}</code></td>
              <td><code class="font-mono text-[11.5px] text-dim">{{ row[2] }}</code></td>
              <td class="text-dim">{{ row[3] }}</td>
              <td class="text-dim">{{ row[4] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SpecEntry>

    <FilePicker
      v-model:open="pickerOpen"
      :client="demoClient"
      :options="pickerOptions"
      @picked="onPicked"
    />
  </section>
</template>
