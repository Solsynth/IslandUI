<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { getFileKind, resolveFileUrl } from '../lib/files'
import { useLightbox } from '../lib/lightbox'

/**
 * The full-viewport media viewer, mounted per open. It reads the shared
 * lightbox store for what is shown and moves the store's index to navigate,
 * so the feed and the viewer always agree on which file is current.
 *
 * The stage is the whole viewport with chrome floating over it: clicking the
 * empty space, Escape or the close button dismisses it. Images fade in once
 * loaded, toggle a binary fit-to-viewport / natural-size zoom, and preload
 * their neighbours; video and audio autoplay with native controls. A failed
 * load offers the file in a new tab instead of a blank stage.
 */
const { state, close, setCurrentIndex } = useLightbox()

const dialogEl = ref<HTMLDialogElement | null>(null)
const zoomed = ref(false)
const failed = ref(false)
/** Playing the exit animation; the dialog stays mounted until it ends. */
const closing = ref(false)
let closeTimer = 0
let scrollLocked = false
let previousOverflow: [string, string] = ['', '']

/** The source whose bytes have loaded; spinner and fade-in key off it. */
const loadedSrc = ref('')

const count = computed(() => state.attachments.length)
const index = computed(() => state.currentIndex)

const current = computed(() => {
  const attachment = state.attachments[state.currentIndex]
  if (!attachment) return null
  return {
    kind: getFileKind(attachment.mimeType, attachment.name),
    url: resolveFileUrl(attachment),
    name: attachment.name,
  }
})

function reset() {
  zoomed.value = false
  failed.value = false
  loadedSrc.value = ''
}

function go(step: number) {
  const next = index.value + step
  if (next < 0 || next >= count.value) return
  setCurrentIndex(next)
  reset()
  preloadNeighbours()
}

function preloadNeighbours() {
  if (typeof Image === 'undefined') return
  for (const offset of [1, -1]) {
    const neighbour = state.attachments[index.value + offset]
    if (!neighbour || getFileKind(neighbour.mimeType, neighbour.name) !== 'image') continue
    const preload = new Image()
    preload.src = resolveFileUrl(neighbour)
  }
}

/*
  Both handlers compare the event's own src against the mounted slide: a
  replaced element can still report its load after Vue has swapped it for the
  next one, which would mark the wrong media as ready.
*/
function markLoaded(event: Event) {
  const source = current.value?.url
  const target = event.target as HTMLImageElement | null
  if (!source || target?.getAttribute('src') !== source) return
  loadedSrc.value = source
  failed.value = false
}

function markFailed(event: Event) {
  const source = current.value?.url
  const target = event.target as HTMLImageElement | null
  if (!source || target?.getAttribute('src') !== source) return
  failed.value = true
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function finishClose() {
  window.clearTimeout(closeTimer)
  closing.value = false
  const dialog = dialogEl.value
  if (dialog?.open && typeof dialog.close === 'function') dialog.close()
  close()
}

/*
  Spends the closing animation before hiding the viewer. Escape arrives here
  too — `cancel` is prevented on the dialog — so every exit looks the same.
*/
function requestClose() {
  if (closing.value) return
  if (prefersReducedMotion()) {
    finishClose()
    return
  }
  closing.value = true
  // Backstop for an animation that never runs (hidden tab, unpainted dialog).
  closeTimer = window.setTimeout(finishClose, 400)
}

function handleAnimationEnd(event: AnimationEvent) {
  // The media fades out alongside the dialog; only the dialog's own end counts.
  if (event.target !== dialogEl.value) return
  if (closing.value) finishClose()
}

/*
  The page scrolls behind the modal dialog, so it is frozen while the viewer
  is up — on both elements, since either can be the scroller.
*/
function lockScroll(locked: boolean) {
  if (locked === scrollLocked) return
  scrollLocked = locked

  if (locked) {
    previousOverflow = [document.documentElement.style.overflow, document.body.style.overflow]
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return
  }

  ;[document.documentElement.style.overflow, document.body.style.overflow] = previousOverflow
}

function handleKeydown(event: KeyboardEvent) {
  if (!state.isOpen) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
  } else if (event.key === 'Escape') {
    event.preventDefault()
    requestClose()
  }
}

/*
  Keyed on the source rather than the index: two entries can share a file, and
  a swap that lands on the same one must not blank a photo that is already up.
*/
watch(() => current.value?.url, () => reset())

function openDialog() {
  const dialog = dialogEl.value
  if (!dialog) return
  if (!dialog.open) {
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
  }
  lockScroll(true)
  reset()
  preloadNeighbours()
}

watch(
  () => state.isOpen,
  async (isOpen) => {
    if (!isOpen) {
      // Closed from outside the viewer (a route change, a parent action):
      // release the dialog and the page scroll lock just like a local close.
      window.clearTimeout(closeTimer)
      closing.value = false
      const dialog = dialogEl.value
      if (dialog?.open && typeof dialog.close === 'function') dialog.close()
      lockScroll(false)
      return
    }
    await nextTick()
    openDialog()
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  if (state.isOpen) openDialog()
})

onBeforeUnmount(() => {
  window.clearTimeout(closeTimer)
  window.removeEventListener('keydown', handleKeydown)
  lockScroll(false)
})
</script>

<template>
  <dialog
    v-if="state.isOpen"
    ref="dialogEl"
    class="lightbox"
    :class="{ 'is-closing': closing }"
    aria-modal="true"
    aria-label="Media viewer"
    @cancel.prevent="requestClose"
    @animationend="handleAnimationEnd"
  >
    <div class="lightbox-stage" @click.self="requestClose">
      <span
        v-if="current?.kind === 'image' && !failed && loadedSrc !== current.url"
        class="lightbox-spinner"
        aria-hidden="true"
      />

      <!-- Keyed on the source so a swap mounts a fresh element and replays its fade. -->
      <img
        v-if="current?.kind === 'image' && !failed"
        :key="current.url"
        class="lightbox-image"
        :class="{ 'is-loaded': loadedSrc === current.url, 'is-zoomed': zoomed }"
        :src="current.url"
        :alt="current.name"
        draggable="false"
        decoding="async"
        @click="zoomed = !zoomed"
        @load="markLoaded"
        @error="markFailed"
      />

      <video
        v-else-if="current?.kind === 'video' && !failed"
        :key="current.url"
        class="lightbox-video"
        :src="current.url"
        controls
        autoplay
        playsinline
        @error="markFailed"
      />

      <div v-else-if="current?.kind === 'audio' && !failed" class="lightbox-audio">
        <svg viewBox="0 0 32 32" fill="currentColor" class="size-10" aria-hidden="true">
          <path d="M25,16V15A9,9,0,0,0,7,15v1A5,5,0,0,0,7,26H9V15a7,7,0,0,1,14,0V26h2a5,5,0,0,0,0-10ZM4,21a3,3,0,0,1,3-3v6A3,3,0,0,1,4,21Zm21,3V18a3,3,0,0,1,0,6Z" />
        </svg>
        <p class="lightbox-audio-name">{{ current.name }}</p>
        <audio :src="current.url" controls autoplay class="w-full" />
      </div>

      <div v-else-if="current && !failed" class="lightbox-file">
        <svg viewBox="0 0 32 32" fill="currentColor" class="size-10" aria-hidden="true">
          <path d="M25.7,9.3l-7-7C18.5,2.1,18.3,2,18,2H8C6.9,2,6,2.9,6,4v24c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V10C26,9.7,25.9,9.5,25.7,9.3z M18,4.4l5.6,5.6H18V4.4z M24,28H8V4h8v6c0,1.1,0.9,2,2,2h6V28z" />
          <path d="M10 22H22V24H10z" />
          <path d="M10 16H22V18H10z" />
        </svg>
        <p class="lightbox-audio-name">{{ current.name }}</p>
      </div>

      <p v-else-if="failed" class="lightbox-failed">
        The file could not be loaded.
        <a v-if="current" :href="current.url" target="_blank" rel="noopener noreferrer">
          Open in new tab
        </a>
      </p>
    </div>

    <div class="lightbox-bar">
      <span class="lightbox-count" aria-live="polite">
        <template v-if="count > 1">{{ index + 1 }} / {{ count }}</template>
      </span>

      <div class="lightbox-actions">
        <a
          v-if="current?.url"
          class="btn btn-circle btn-sm lightbox-btn"
          :href="current.url"
          :download="current.name"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" class="size-4" aria-hidden="true">
            <path d="M13 7 12.3 6.3 8.5 10.1 8.5 1 7.5 1 7.5 10.1 3.7 6.3 3 7 8 12z" />
            <path d="M13,12v2H3v-2H2v2l0,0c0,0.6,0.4,1,1,1h10c0.6,0,1-0.4,1-1l0,0v-2H13z" />
          </svg>
        </a>

        <button
          v-if="current?.kind === 'image' && !failed"
          type="button"
          class="btn btn-circle btn-sm lightbox-btn"
          :aria-label="zoomed ? 'Zoom out' : 'Zoom in'"
          @click="zoomed = !zoomed"
        >
          <svg v-if="zoomed" viewBox="0 0 16 16" fill="currentColor" class="size-4" aria-hidden="true">
            <path d="M4 6H9V7H4z" />
            <path d="M10.7,10C11.5,9,12,7.8,12,6.5C12,3.5,9.5,1,6.5,1S1,3.5,1,6.5S3.5,12,6.5,12c1.3,0,2.5-0.5,3.5-1.3l3.8,3.8l0.7-0.7L10.7,10z M6.5,11C4,11,2,9,2,6.5S4,2,6.5,2S11,4,11,6.5S9,11,6.5,11L6.5,11z" />
          </svg>
          <svg v-else viewBox="0 0 16 16" fill="currentColor" class="size-4" aria-hidden="true">
            <path d="M9 6 7 6 7 4 6 4 6 6 4 6 4 7 6 7 6 9 7 9 7 7 9 7z" />
            <path d="M10.7,10C11.5,9,12,7.8,12,6.5C12,3.5,9.5,1,6.5,1S1,3.5,1,6.5S3.5,12,6.5,12c1.3,0,2.5-0.5,3.5-1.3l3.8,3.8l0.7-0.7L10.7,10z M6.5,11C4,11,2,9,2,6.5S4,2,6.5,2S11,4,11,6.5S9,11,6.5,11L6.5,11z" />
          </svg>
        </button>

        <button
          type="button"
          class="btn btn-circle btn-sm lightbox-btn"
          aria-label="Close"
          @click="requestClose"
        >
          <svg viewBox="0 0 32 32" fill="currentColor" class="size-4" aria-hidden="true">
            <path d="M17.4141 16 24 9.4141 22.5859 8 16 14.5859 9.4143 8 8 9.4141 14.5859 16 8 22.5859 9.4143 24 16 17.4141 22.5859 24 24 22.5859 17.4141 16z" />
          </svg>
        </button>
      </div>
    </div>

    <button
      v-if="count > 1"
      type="button"
      class="btn btn-circle lightbox-step lightbox-step-prev"
      aria-label="Previous"
      :disabled="index === 0"
      @click="go(-1)"
    >
      <svg viewBox="0 0 16 16" fill="currentColor" class="size-5" aria-hidden="true">
        <path d="M5 8 10 3 10.7 3.7 6.4 8 10.7 12.3 10 13z" />
      </svg>
    </button>
    <button
      v-if="count > 1"
      type="button"
      class="btn btn-circle lightbox-step lightbox-step-next"
      aria-label="Next"
      :disabled="index === count - 1"
      @click="go(1)"
    >
      <svg viewBox="0 0 16 16" fill="currentColor" class="size-5" aria-hidden="true">
        <path d="M11 8 6 13 5.3 12.3 9.6 8 5.3 3.7 6 3z" />
      </svg>
    </button>

    <!-- The caption repeats the file name, so it is hidden from assistive tech. -->
    <p v-if="current?.name" class="lightbox-caption" aria-hidden="true">{{ current.name }}</p>
  </dialog>
</template>
