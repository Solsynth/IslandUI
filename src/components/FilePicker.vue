<script setup lang="ts">
/**
 * The native file picker: a dialog that browses the Solar Network drive
 * directly, with no iframe, no postMessage channel and no page reload.
 *
 * It keeps the picker's own folder, search and selection state, so two
 * pickers on one page never move each other. Files uploaded while picking are
 * sent straight to the drive: indexed when you are in the Drive tab, or
 * unindexed when you are in Uploads so a one-off attachment does not litter
 * the user's folder tree.
 */
import { computed, nextTick, onBeforeUnmount, ref, useId, watch, type Component } from 'vue'
import {
  Archive16,
  ArrowUp16,
  Checkmark16,
  ChevronRight16,
  Close16,
  Code16,
  DataBase16,
  DataTable16,
  Document16,
  DocumentBlank16,
  DocumentPdf16,
  Folder16,
  Image16,
  Music16,
  PresentationFile16,
  Search16,
  Upload16,
  Video16,
  WarningAlt16,
} from '@carbon/icons-vue'

import { ApiError } from '../lib/api'
import { createDriveClient } from '../lib/drive'
import {
  driveFileExtension,
  driveFileGroup,
  driveFileIsPublic,
  driveFileKind,
  driveFileMime,
  driveFileSize,
  formatBytes,
  isFileSelectable,
  localizedKindLabel,
  normalizePickerOptions,
  pickerAcceptAttribute,
} from '../lib/driveFiles'
import { formatLabel } from '../lib/labels'
import { useFilePickerBrowser } from '../lib/picker'
import type { DriveClient, DriveFile, DriveFileGroup } from '../types/drive'
import {
  DEFAULT_FILE_PICKER_LABELS,
  type FilePickerLabels,
  type FilePickerOptions,
  type PickedFile,
} from '../types/picker'

const props = withDefaults(
  defineProps<{
    /** Controls dialog visibility; use with `v-model:open`. */
    open?: boolean
    /** Existing transport; omit to create one from `configureIsland()`. */
    client?: DriveClient
    /** What to list, accept and call the picker. */
    options?: FilePickerOptions
    /** Partial overrides for the English default labels. */
    labels?: Partial<FilePickerLabels>
    /** Allow closing with Escape, the close button and Cancel. Defaults to true. */
    dismissible?: boolean
  }>(),
  { open: false, dismissible: true },
)

const emit = defineEmits<{
  'update:open': [open: boolean]
  picked: [files: PickedFile[]]
  cancelled: []
  error: [message: string]
}>()

const labels = computed<FilePickerLabels>(() => ({
  ...DEFAULT_FILE_PICKER_LABELS,
  ...props.labels,
}))
const resolvedOptions = computed(() => normalizePickerOptions(props.options))

let fallbackClient: DriveClient | null = null
function resolveClient(): DriveClient {
  if (props.client) return props.client
  fallbackClient ??= createDriveClient()
  return fallbackClient
}

function describeError(caught: unknown): string {
  if (caught instanceof ApiError) {
    if (caught.status === 403) return labels.value.errorForbidden
    if (caught.status === 404) return labels.value.errorMissing
    return caught.message || labels.value.errorUnknown
  }
  if (caught instanceof Error && caught.message) return caught.message
  return labels.value.errorUnknown
}

const {
  source,
  folderId,
  crumbs,
  items,
  loading,
  loadingMore,
  error,
  query,
  hasMore,
  isEmpty,
  enter,
  jumpTo,
  search,
  setSource,
  reset,
  reload,
  loadMore,
  dispose,
} = useFilePickerBrowser({
  client: resolveClient,
  options: () => resolvedOptions.value,
  rootLabel: () => labels.value.root,
  describeError,
  immediate: false,
})
const resolvedSignature = computed(() => JSON.stringify(resolvedOptions.value))

const dialogEl = ref<HTMLDialogElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const selected = ref<Map<string, DriveFile>>(new Map())
const recentUploads = ref<DriveFile[]>([])
const activeId = ref<string | null>(null)
const dragDepth = ref(0)
const uploading = ref(false)
const uploadPercent = ref(0)
const uploadName = ref('')
const uploadError = ref('')
let uploadController: AbortController | null = null
const idPrefix = useId()

const multiple = computed(() => resolvedOptions.value.multiple)
const chosenList = computed(() => [...selected.value.values()])
const chosenCount = computed(() => selected.value.size)
const canUpload = computed(() => resolvedOptions.value.upload)
const showSources = computed(
  () => resolvedOptions.value.allowUnindexed && resolvedOptions.value.view !== 'folders',
)
const dragging = computed(() => dragDepth.value > 0)
const uploadTarget = computed(
  () => crumbs.value[crumbs.value.length - 1]?.name ?? labels.value.root,
)
const searchPlaceholder = computed(() =>
  source.value === 'unindexed'
    ? labels.value.searchUnindexed
    : labels.value.searchPlaceholder,
)
const dropHint = computed(() =>
  source.value === 'drive'
    ? formatLabel(labels.value.dropHintFolder, { folder: uploadTarget.value })
    : labels.value.dropHintUnindexed,
)
const heading = computed(() => resolvedOptions.value.title || labels.value.title)
const guidance = computed(() => resolvedOptions.value.description || labels.value.description)
const acceptAttribute = computed(() => pickerAcceptAttribute(resolvedOptions.value) || undefined)

const canConfirm = computed(() => {
  if (chosenCount.value === 0) return false
  if (!multiple.value) return true
  return chosenList.value.every((file) => isFileSelectable(file, resolvedOptions.value))
})

const emptyMessage = computed(() => {
  const term = query.value.trim()
  if (term) return formatLabel(labels.value.emptySearch, { query: term })
  if (resolvedOptions.value.emptyHint) return resolvedOptions.value.emptyHint
  if (resolvedOptions.value.view === 'files' && items.value.length > 0) {
    return labels.value.emptyFiltered
  }
  if (source.value === 'unindexed') return labels.value.emptyUnindexed
  return labels.value.empty
})

/**
 * Uploaded rows that have not reached the listing yet come first. In the
 * Drive tab the refreshed listing is authoritative; in Uploads the endpoint
 * catches up a beat later, so the local row bridges the gap without repeating
 * once the listing contains the id.
 */
const rows = computed(() => {
  if (source.value === 'drive') return items.value
  const recentIds = new Set(recentUploads.value.map((file) => file.id))
  return [...recentUploads.value, ...items.value.filter((file) => !recentIds.has(file.id))]
})

const GROUP_ICONS: Record<DriveFileGroup, Component> = {
  folder: Folder16,
  image: Image16,
  video: Video16,
  audio: Music16,
  document: Document16,
  archive: Archive16,
  code: Code16,
  data: DataBase16,
}

function iconFor(file: DriveFile): Component {
  const group = driveFileGroup(file)
  if (group === 'document' && !file.isFolder) {
    const extension = driveFileExtension(file.name)
    if (extension === 'pdf') return DocumentPdf16
    if (extension === 'xlsx' || extension === 'xls' || extension === 'csv' || extension === 'ods') return DataTable16
    if (extension === 'pptx' || extension === 'ppt' || extension === 'odp' || extension === 'key') return PresentationFile16
    if (!extension) return DocumentBlank16
  }
  return GROUP_ICONS[group]
}

function kindLabel(file: DriveFile): string {
  return localizedKindLabel(driveFileGroup(file), labels.value)
}

function isChosen(file: DriveFile): boolean {
  return selected.value.has(file.id)
}

function isSelectable(file: DriveFile): boolean {
  return isFileSelectable(file, resolvedOptions.value)
}

function isUpload(file: DriveFile): boolean {
  return recentUploads.value.some((entry) => entry.id === file.id)
}

function isNavigable(file: DriveFile): boolean {
  return file.isFolder && resolvedOptions.value.view === 'files'
}

function rowId(fileId: string): string {
  return `${idPrefix}-row-${fileId}`
}

function openFolder(file: DriveFile) {
  if (!file.isFolder || source.value !== 'drive') return
  activeId.value = null
  void enter(file.id)
}

function toggle(file: DriveFile) {
  if (!isSelectable(file)) return
  const next = new Map(selected.value)
  if (next.has(file.id)) {
    next.delete(file.id)
  } else {
    if (!multiple.value) next.clear()
    next.set(file.id, file)
  }
  selected.value = next
}

function activate(file: DriveFile) {
  if (isNavigable(file)) {
    openFolder(file)
    return
  }
  if (file.isFolder) {
    toggle(file)
    return
  }
  toggle(file)
}

function onDoubleClick(file: DriveFile) {
  if (file.isFolder) {
    if (resolvedOptions.value.view === 'files') {
      openFolder(file)
      return
    }
    if (!isChosen(file)) toggle(file)
    if (!multiple.value) confirm()
    return
  }
  if (!isSelectable(file)) return
  if (!isChosen(file)) toggle(file)
  if (!multiple.value) confirm()
}

function move(delta: number) {
  const list = rows.value
  if (list.length === 0) return
  const index = list.findIndex((item) => item.id === activeId.value)
  const next = index < 0 ? 0 : Math.min(list.length - 1, Math.max(0, index + delta))
  activeId.value = list[next]?.id ?? null
  const element = document.getElementById(rowId(activeId.value ?? ''))
  element?.focus()
  element?.scrollIntoView?.({ block: 'nearest' })
}

function onListKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    move(1)
    return
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    move(-1)
    return
  }
  if (event.key === 'Enter') {
    const file = rows.value.find((item) => item.id === activeId.value)
    if (!file) return
    event.preventDefault()
    activate(file)
  }
}

function toPicked(file: DriveFile): PickedFile {
  const kind = driveFileKind(file)
  return {
    id: file.id,
    name: file.name,
    isFolder: file.isFolder,
    mimeType: driveFileMime(file),
    size: driveFileSize(file),
    extension: driveFileExtension(file.name),
    kind: kind.label,
    parentId: file.parentId ?? null,
    createdAt: file.createdAt ?? '',
    updatedAt: file.updatedAt ?? '',
    isPublic: driveFileIsPublic(file),
    file,
  }
}

function closeNative() {
  const dialog = dialogEl.value
  if (dialog?.open && typeof dialog.close === 'function') dialog.close()
}

function abortUpload() {
  uploadController?.abort()
  uploadController = null
}

function finishPicked(files: PickedFile[]) {
  emit('picked', files)
  emit('update:open', false)
  closeNative()
}

function confirm() {
  if (!canConfirm.value || uploading.value) return
  finishPicked(chosenList.value.map(toPicked))
}

function cancel() {
  if (!props.dismissible) return
  abortUpload()
  emit('cancelled')
  emit('update:open', false)
  closeNative()
}

function clearSelection() {
  selected.value = new Map()
}

function removeUpload(file: DriveFile) {
  recentUploads.value = recentUploads.value.filter((entry) => entry.id !== file.id)
  const next = new Map(selected.value)
  next.delete(file.id)
  selected.value = next
}

function requestUpload() {
  if (!uploading.value) fileInput.value?.click()
}

function onFilesPicked(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  input.value = ''
  if (files.length) void uploadFiles(files)
}

function hasFileDrag(event: DragEvent): boolean {
  return Array.from(event.dataTransfer?.types ?? []).includes('Files')
}

function onDragEnter(event: DragEvent) {
  if (!canUpload.value || !hasFileDrag(event)) return
  event.preventDefault()
  dragDepth.value += 1
}

function onDragOver(event: DragEvent) {
  if (!canUpload.value || !hasFileDrag(event)) return
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
}

function onDragLeave() {
  dragDepth.value = Math.max(0, dragDepth.value - 1)
}

function onDrop(event: DragEvent) {
  if (!canUpload.value) return
  event.preventDefault()
  dragDepth.value = 0
  const files = Array.from(event.dataTransfer?.files ?? [])
  if (files.length) void uploadFiles(files)
}

async function uploadFiles(files: File[]) {
  if (!canUpload.value || uploading.value || files.length === 0) return
  uploading.value = true
  uploadError.value = ''
  const indexed = source.value === 'drive'
  const parentId = indexed ? folderId.value : null
  const controller = new AbortController()
  uploadController = controller
  const next = new Map(selected.value)
  const created: DriveFile[] = []
  try {
    for (const [index, file] of files.entries()) {
      uploadName.value = file.name
      uploadPercent.value = 0
      const row = await resolveClient().upload(file, {
        indexed,
        parentId,
        signal: controller.signal,
        onProgress: (percent) => {
          uploadPercent.value = percent
        },
      })
      created.push(row)
      if (!indexed) recentUploads.value = [row, ...recentUploads.value]
      if (isFileSelectable(row, resolvedOptions.value)) {
        if (!multiple.value) next.clear()
        next.set(row.id, row)
      }
      uploadPercent.value = Math.round(((index + 1) / files.length) * 100)
    }
    selected.value = next
  } catch (caught) {
    if (!controller.signal.aborted) {
      const message =
        caught instanceof Error && caught.message ? caught.message : labels.value.errorUpload
      uploadError.value = message
      emit('error', message)
    }
  } finally {
    if (uploadController === controller) uploadController = null
    uploading.value = false
    uploadName.value = ''
  }
  if (created.length > 0 && !controller.signal.aborted) {
    await reload()
  }
}

function resetPicker() {
  abortUpload()
  clearSelection()
  recentUploads.value = []
  uploadError.value = ''
  uploadName.value = ''
  uploadPercent.value = 0
  activeId.value = null
  dragDepth.value = 0
  reset()
}

function openDialog() {
  const dialog = dialogEl.value
  if (!dialog) return
  if (!dialog.open) {
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
  }
}

watch(
  () => props.open,
  async (open) => {
    if (!open) {
      abortUpload()
      closeNative()
      return
    }
    await nextTick()
    openDialog()
    resetPicker()
  },
  { immediate: true },
)

watch(resolvedSignature, () => {
  if (props.open) resetPicker()
})

onBeforeUnmount(() => {
  abortUpload()
  dispose()
  closeNative()
})

defineExpose({ confirm, cancel, clearSelection, resetPicker })
</script>

<template>
  <dialog
    v-if="open"
    ref="dialogEl"
    class="file-picker-dialog"
    aria-modal="true"
    :aria-label="heading"
    @cancel.prevent="cancel"
    @click.self="cancel"
  >
    <div
      class="file-picker"
      @dragenter="onDragEnter"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @drop="onDrop"
    >
      <header class="file-picker-head">
        <span class="icon-tile icon-tile-primary">
          <Folder16 aria-hidden="true" />
        </span>
        <div class="file-picker-head-copy">
          <h2 class="title file-picker-title">{{ heading }}</h2>
          <p class="voice file-picker-guidance">{{ guidance }}</p>
        </div>
        <button
          v-if="dismissible"
          type="button"
          class="file-picker-close"
          :aria-label="labels.close"
          :title="labels.close"
          @click="cancel"
        >
          <Close16 aria-hidden="true" />
        </button>
      </header>

      <div v-if="showSources" class="file-picker-sources" role="tablist" :aria-label="labels.sources">
        <button
          type="button"
          role="tab"
          class="file-picker-tab"
          :aria-selected="source === 'drive'"
          @click="setSource('drive')"
        >
          {{ labels.driveTab }}
        </button>
        <button
          type="button"
          role="tab"
          class="file-picker-tab"
          :aria-selected="source === 'unindexed'"
          @click="setSource('unindexed')"
        >
          {{ labels.unindexedTab }}
        </button>
      </div>

      <div v-if="source === 'drive'" class="file-picker-trail">
        <button
          type="button"
          class="file-picker-up"
          :aria-label="labels.up"
          :title="labels.up"
          :disabled="crumbs.length <= 1"
          @click="enter(crumbs[crumbs.length - 2]?.id ?? null)"
        >
          <ArrowUp16 aria-hidden="true" />
        </button>
        <nav class="file-picker-crumbs" :aria-label="labels.breadcrumb">
          <template v-for="(crumb, index) in crumbs" :key="crumb.id ?? 'root'">
            <span v-if="index > 0" class="file-picker-sep" aria-hidden="true">/</span>
            <button
              type="button"
              class="file-picker-crumb"
              :class="{ 'is-current': index === crumbs.length - 1 }"
              @click="jumpTo(index)"
            >
              {{ crumb.name }}
            </button>
          </template>
        </nav>
      </div>

      <div class="file-picker-toolbar">
        <label class="file-picker-search">
          <Search16 aria-hidden="true" />
          <input
            type="search"
            :value="query"
            :placeholder="searchPlaceholder"
            :aria-label="labels.search"
            @input="search(($event.target as HTMLInputElement).value)"
          />
        </label>

        <template v-if="canUpload">
          <input
            ref="fileInput"
            class="sr-only"
            type="file"
            tabindex="-1"
            aria-hidden="true"
            :accept="acceptAttribute"
            :multiple="multiple"
            @change="onFilesPicked"
          />
          <button
            type="button"
            class="btn btn-ghost btn-sm file-picker-upload"
            :disabled="uploading"
            :title="canUpload ? labels.upload : undefined"
            @click="requestUpload"
          >
            <Upload16 class="size-3.5" aria-hidden="true" />
            {{ uploading ? formatLabel(labels.uploading, { percent: uploadPercent }) : labels.upload }}
          </button>
        </template>
      </div>

      <div class="file-picker-list" @keydown="onListKeydown">
        <div v-if="loading" class="file-picker-skeletons" aria-hidden="true">
          <div v-for="row in 6" :key="row" class="file-picker-skeleton" />
        </div>

        <div v-else-if="error" class="file-picker-state">
          <WarningAlt16 class="size-5 text-error" aria-hidden="true" />
          <p class="file-picker-state-text is-error">{{ error }}</p>
          <button type="button" class="btn btn-ghost btn-xs" @click="reload()">
            {{ labels.retry }}
          </button>
        </div>

        <div v-else-if="isEmpty && chosenCount === 0" class="file-picker-state">
          <span class="file-picker-empty-icon">
            <Folder16 class="size-5 text-faint" aria-hidden="true" />
          </span>
          <p class="voice file-picker-state-text">{{ emptyMessage }}</p>
          <button
            v-if="canUpload"
            type="button"
            class="btn btn-outline btn-xs"
            @click="requestUpload"
          >
            <Upload16 class="size-3" aria-hidden="true" />
            {{ labels.upload }}
          </button>
        </div>

        <template v-else>
          <ul class="file-picker-rows" role="listbox" :aria-multiselectable="multiple">
            <li
              v-for="file in rows"
              :id="rowId(file.id)"
              :key="file.id"
              tabindex="0"
              role="option"
              :aria-selected="isChosen(file)"
              :aria-disabled="!isSelectable(file) && !isNavigable(file)"
              class="file-picker-row"
              :class="{
                'is-chosen': isChosen(file),
                'is-dimmed': !isSelectable(file) && !isNavigable(file),
                'is-folder': file.isFolder,
              }"
              @click="activate(file)"
              @dblclick.stop="onDoubleClick(file)"
              @focus="activeId = file.id"
            >
              <span v-if="isSelectable(file)" class="file-picker-check" aria-hidden="true">
                <Checkmark16 v-if="isChosen(file)" class="size-3" />
              </span>
              <span v-else class="file-picker-check-spacer" aria-hidden="true" />

              <component :is="iconFor(file)" class="size-4 shrink-0 text-faint" aria-hidden="true" />

              <span class="file-picker-name" :title="file.name">{{ file.name }}</span>

              <span v-if="isUpload(file)" class="chip chip-active file-picker-new">{{ labels.new }}</span>
              <span
                v-else-if="!file.isFolder && !isSelectable(file)"
                class="file-picker-not-accepted"
              >
                {{ labels.notAccepted }}
              </span>

              <span class="file-picker-size">{{ file.isFolder ? '—' : formatBytes(driveFileSize(file)) }}</span>
              <span class="file-picker-kind">{{ kindLabel(file) }}</span>

              <button
                v-if="isUpload(file)"
                type="button"
                class="file-picker-remove"
                :aria-label="labels.removeNew"
                :title="labels.removeNew"
                @click.stop="removeUpload(file)"
              >
                <Close16 class="size-3" aria-hidden="true" />
              </button>

              <button
                v-if="file.isFolder"
                type="button"
                class="file-picker-open"
                :aria-label="`${labels.openFolder}: ${file.name}`"
                :title="labels.openFolder"
                @click.stop="openFolder(file)"
              >
                <ChevronRight16 class="size-4" aria-hidden="true" />
              </button>
            </li>
          </ul>

          <div v-if="hasMore" class="file-picker-more">
            <button
              type="button"
              class="btn btn-ghost btn-xs"
              :disabled="loadingMore"
              @click="loadMore()"
            >
              {{ loadingMore ? labels.loadingMore : labels.loadMore }}
            </button>
          </div>
        </template>
      </div>

      <div
        v-if="dragging || uploading"
        class="file-picker-overlay"
        role="status"
        aria-live="polite"
      >
        <span class="file-picker-overlay-icon">
          <Upload16 class="size-6" aria-hidden="true" />
        </span>
        <p class="voice file-picker-overlay-text">
          {{
            uploading
              ? formatLabel(labels.uploadingFile, { name: uploadName })
              : labels.drop
          }}
        </p>
        <div v-if="uploading" class="file-picker-overlay-meter" aria-hidden="true">
          <span :style="{ width: `${uploadPercent}%` }" />
        </div>
        <p v-else class="file-picker-overlay-hint">{{ dropHint }}</p>
      </div>

      <footer class="file-picker-foot">
        <span
          class="file-picker-summary"
          :class="{ 'is-error': uploadError }"
          aria-live="polite"
        >
          <template v-if="uploadError">{{ uploadError }}</template>
          <template v-else-if="chosenCount === 0">{{ labels.nothingSelected }}</template>
          <template v-else-if="chosenCount === 1">{{ labels.selectedOne }}</template>
          <template v-else>
            {{ formatLabel(labels.selectedMany, { n: chosenCount }) }}
          </template>
        </span>
        <div class="file-picker-actions">
          <button
            v-if="dismissible"
            type="button"
            class="btn btn-ghost btn-sm"
            @click="cancel"
          >
            {{ labels.cancel }}
          </button>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            :disabled="!canConfirm || uploading"
            @click="confirm"
          >
            {{ labels.select }}
          </button>
        </div>
      </footer>
    </div>
  </dialog>
</template>
