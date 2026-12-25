<script setup lang="ts">
/**
 * The shared file uploader: drop a file (or choose one) and Island UI sends
 * the bytes straight to the Solar Network drive — no iframe, no app-specific
 * upload code.
 *
 * `FileUpload` owns a small queue with per-file progress, cancel, retry, and
 * dismissal. Use `variant="button"` for an inline trigger, or the default
 * dropzone in a form or panel. Pass a `DriveClient` to share one transport
 * across the page; omit it to use the configured default.
 */
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Checkmark16, Close16, Renew16, Upload16, WarningAlt16 } from '@carbon/icons-vue'

import { createDriveClient } from '../lib/drive'
import { formatBytes } from '../lib/driveFiles'
import { formatLabel } from '../lib/labels'
import { useFileUploads } from '../lib/upload'
import type { DriveClient, DriveFile } from '../types/drive'
import {
  DEFAULT_FILE_UPLOAD_LABELS,
  type FileUploadLabels,
  type FileUploadTask,
} from '../types/upload'

const props = withDefaults(
  defineProps<{
    /** Existing transport; omit to create one from `configureIsland()`. */
    client?: DriveClient
    /** Folder that receives indexed uploads; null uploads to the drive root. */
    parentId?: string | null
    /** Join the drive folder tree (default). Pass false for unindexed uploads. */
    indexed?: boolean
    /** Permit choosing or dropping more than one file. */
    multiple?: boolean
    /** Native `accept` filter, e.g. `image/*,.pdf`. */
    accept?: string
    disabled?: boolean
    /** `dropzone` is the full target; `button` is an inline trigger. */
    variant?: 'dropzone' | 'button'
    /** Reject files larger than this many bytes before uploading. */
    maxSize?: number
    /** Draw the task list under the control. Defaults to true. */
    showQueue?: boolean
    /** Partial overrides for the English default labels. */
    labels?: Partial<FileUploadLabels>
  }>(),
  {
    parentId: null,
    indexed: true,
    multiple: true,
    accept: '',
    disabled: false,
    variant: 'dropzone',
    showQueue: true,
  },
)

const emit = defineEmits<{
  uploaded: [file: DriveFile]
  error: [message: string, file: File]
  'update:busy': [busy: boolean]
}>()

const labels = computed<FileUploadLabels>(() => ({
  ...DEFAULT_FILE_UPLOAD_LABELS,
  ...props.labels,
}))

const fileInput = ref<HTMLInputElement | null>(null)
const dragDepth = ref(0)
const dragging = computed(() => dragDepth.value > 0)

let fallbackClient: DriveClient | null = null

function resolveClient(): DriveClient {
  if (props.client) return props.client
  fallbackClient ??= createDriveClient()
  return fallbackClient
}

function acceptsFile(file: File): boolean {
  const rules = props.accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
  if (rules.length === 0) return true
  const name = file.name.toLowerCase()
  const type = (file.type || '').toLowerCase()
  return rules.some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule)
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))
    return type === rule
  })
}

const {
  tasks,
  busy,
  enqueue,
  cancel,
  retry,
  remove,
  clearFinished,
  reset,
} = useFileUploads({
  client: resolveClient,
  parentId: () => props.parentId ?? null,
  indexed: () => props.indexed,
  validate: (file) => {
    if (!acceptsFile(file)) {
      return formatLabel(labels.value.notAccepted, { name: file.name })
    }
    if (props.maxSize && file.size > props.maxSize) {
      return formatLabel(labels.value.tooLarge, { name: file.name })
    }
    return null
  },
  onUploaded: (file) => emit('uploaded', file),
  onFailed: (message, file) => emit('error', message, file),
})

watch(busy, (value) => emit('update:busy', value))

const hasFinished = computed(() =>
  tasks.value.some((task) => task.status === 'done' || task.status === 'error' || task.status === 'cancelled'),
)

const summary = computed(() => {
  const active = tasks.value.filter((task) => task.status === 'queued' || task.status === 'uploading').length
  if (active > 0) return formatLabel(labels.value.summaryActive, { n: active })
  const failed = tasks.value.filter((task) => task.status === 'error').length
  if (failed > 0) return formatLabel(labels.value.summaryFailed, { n: failed })
  const done = tasks.value.filter((task) => task.status === 'done').length
  if (done > 0) return formatLabel(labels.value.summaryDone, { n: done })
  return labels.value.queue
})

function statusLabel(task: FileUploadTask): string {
  switch (task.status) {
    case 'queued':
      return labels.value.queued
    case 'uploading':
      return `${labels.value.uploading} ${task.progress}%`
    case 'done':
      return labels.value.done
    case 'cancelled':
      return labels.value.cancelled
    default:
      return labels.value.failed
  }
}

function openPicker() {
  if (!props.disabled) fileInput.value?.click()
}

function submitFiles(input: FileList | null | undefined) {
  const files = Array.from(input ?? [])
  if (files.length === 0) return
  enqueue(props.multiple ? files : files.slice(0, 1))
}

function onFilesPicked(event: Event) {
  const input = event.target as HTMLInputElement
  submitFiles(input.files)
  input.value = ''
}

function hasFileDrag(event: DragEvent): boolean {
  return Array.from(event.dataTransfer?.types ?? []).includes('Files')
}

function onDragEnter(event: DragEvent) {
  if (props.disabled || !hasFileDrag(event)) return
  event.preventDefault()
  dragDepth.value += 1
}

function onDragOver(event: DragEvent) {
  if (props.disabled || !hasFileDrag(event)) return
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
}

function onDragLeave() {
  dragDepth.value = Math.max(0, dragDepth.value - 1)
}

function onDrop(event: DragEvent) {
  if (props.disabled) return
  event.preventDefault()
  dragDepth.value = 0
  submitFiles(event.dataTransfer?.files)
}

onBeforeUnmount(() => reset())

defineExpose({
  tasks,
  busy,
  enqueue,
  cancel,
  retry,
  remove,
  clearFinished,
  reset,
})
</script>

<template>
  <div
    class="file-upload"
    :class="[`file-upload-${variant}`, { 'is-dragging': dragging, 'is-disabled': disabled }]"
    @dragenter="onDragEnter"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <input
      ref="fileInput"
      class="sr-only"
      type="file"
      tabindex="-1"
      aria-hidden="true"
      :accept="accept || undefined"
      :multiple="multiple"
      :disabled="disabled"
      @change="onFilesPicked"
    />

    <div v-if="variant === 'dropzone'" class="file-upload-drop">
      <span class="file-upload-icon">
        <Upload16 aria-hidden="true" />
      </span>
      <div class="file-upload-copy">
        <p class="file-upload-title">{{ dragging ? labels.dropActive : labels.drop }}</p>
        <p class="file-upload-hint">{{ disabled ? labels.disabledHint : labels.dropHint }}</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" :disabled="disabled" @click="openPicker">
        {{ multiple ? labels.chooseFiles : labels.chooseFile }}
      </button>
    </div>

    <button
      v-else
      type="button"
      class="btn btn-outline btn-sm gap-1.5"
      :disabled="disabled"
      @click="openPicker"
    >
      <Upload16 class="size-3.5" aria-hidden="true" />
      {{ multiple ? labels.chooseFiles : labels.chooseFile }}
    </button>

    <section
      v-if="showQueue && tasks.length > 0"
      class="file-upload-queue"
      :aria-label="labels.queue"
    >
      <header class="file-upload-queue-head">
        <span class="file-upload-queue-title">{{ labels.queue }}</span>
        <span class="file-upload-queue-summary" aria-live="polite">{{ summary }}</span>
        <button
          v-if="hasFinished"
          type="button"
          class="btn btn-ghost btn-xs file-upload-clear"
          @click="clearFinished"
        >
          {{ labels.clearFinished }}
        </button>
      </header>

      <ul class="file-upload-list">
        <li v-for="task in tasks" :key="task.id" class="file-upload-task">
          <span class="file-upload-state" :class="`is-${task.status}`" aria-hidden="true">
            <Checkmark16 v-if="task.status === 'done'" />
            <WarningAlt16 v-else-if="task.status === 'error'" />
            <span v-else class="dot" :class="task.status === 'cancelled' ? 'bg-faint' : 'bg-primary'" />
          </span>

          <div class="file-upload-task-body">
            <div class="file-upload-task-line">
              <span class="file-upload-task-name" :title="task.name">{{ task.name }}</span>
              <span class="file-upload-task-status">{{ statusLabel(task) }}</span>
            </div>
            <div
              class="file-upload-meter"
              role="progressbar"
              :aria-label="task.name"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-valuenow="task.status === 'done' ? 100 : task.progress"
            >
              <span
                class="file-upload-meter-fill"
                :class="{ 'is-error': task.status === 'error', 'is-done': task.status === 'done' }"
                :style="{ width: `${task.status === 'done' ? 100 : task.progress}%` }"
              />
            </div>
            <p v-if="task.error" class="file-upload-task-error">{{ task.error }}</p>
            <span class="file-upload-task-size">{{ formatBytes(task.size) }}</span>
          </div>

          <button
            v-if="task.status === 'queued' || task.status === 'uploading'"
            type="button"
            class="file-upload-action"
            :aria-label="formatLabel(labels.cancel, { name: task.name })"
            :title="formatLabel(labels.cancel, { name: task.name })"
            @click="cancel(task.id)"
          >
            <Close16 aria-hidden="true" />
          </button>
          <button
            v-else-if="(task.status === 'error' || task.status === 'cancelled') && task.retryable !== false"
            type="button"
            class="file-upload-action"
            :aria-label="formatLabel(labels.retry, { name: task.name })"
            :title="formatLabel(labels.retry, { name: task.name })"
            @click="retry(task.id)"
          >
            <Renew16 aria-hidden="true" />
          </button>
          <button
            v-if="task.status !== 'uploading' && task.status !== 'queued'"
            type="button"
            class="file-upload-action"
            :aria-label="formatLabel(labels.remove, { name: task.name })"
            :title="formatLabel(labels.remove, { name: task.name })"
            @click="remove(task.id)"
          >
            <Close16 aria-hidden="true" />
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>
