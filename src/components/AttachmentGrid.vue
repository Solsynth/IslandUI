<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'

import { getAspectRatio, getFileKind } from '../lib/files'
import { useLightbox } from '../lib/lightbox'
import type { FileAttachment, FileKind } from '../types/media'
import AttachmentItem from './AttachmentItem.vue'
import FileImage from './FileImage.vue'

/**
 * A collection of attachments in the feed's two shapes.
 *
 * One file draws a box at its own aspect ratio: `flush` clamps the ratio to
 * [0.1, 10], caps the height and fills the empty bands with a blurred copy of
 * the picture, while the default presentation caps the height at `maxHeight`.
 * Several files become a horizontal snap strip with an `n/total` counter,
 * hover arrows and a show-more control past `maxVisible`. Every tile click
 * opens the lightbox with the media-only list, so a PDF in the middle does
 * not break stepping from one picture to the next.
 */
const props = withDefaults(
  defineProps<{
    /** Files to show, in display order. */
    attachments: FileAttachment[]
    /** Height cap for the non-flush single box, in pixels. */
    maxHeight?: number
    /** Tiles shown in the strip before the show-more control appears. */
    maxVisible?: number
    /** Full-bleed presentation: no single rounding, breaks out of card padding. */
    flush?: boolean
  }>(),
  {
    maxHeight: 500,
    maxVisible: 6,
    flush: false,
  },
)

const showAll = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

const { open: openLightbox } = useLightbox()

const displayAttachments = computed(() =>
  showAll.value ? props.attachments : props.attachments.slice(0, props.maxVisible),
)

const singleAttachment = computed(() => props.attachments[0] ?? null)

const singleAttachmentStyle = computed(() => {
  const attachment = singleAttachment.value
  if (!attachment) return { width: '100%' }
  const rawRatio = getAspectRatio(attachment)

  if (props.flush) {
    const ratio = Math.min(Math.max(rawRatio, 0.1), 10)
    const maxHeight = ratio > 1 ? 300 : 380
    return {
      width: '100%',
      aspectRatio: String(ratio),
      maxHeight: `${maxHeight}px`,
    }
  }

  return {
    width: '100%',
    aspectRatio: String(rawRatio),
    maxHeight: `${props.maxHeight}px`,
  }
})

function kindOf(attachment: FileAttachment): FileKind {
  return getFileKind(attachment.mimeType, attachment.name)
}

/** Each strip tile keeps a fixed height; images vary in width by ratio. */
function getItemStyle(attachment: FileAttachment): Record<string, string> {
  const kind = kindOf(attachment)
  if (kind === 'audio') return { width: '280px', height: '120px' }
  if (kind === 'image') {
    const height = 240
    const width = Math.min(Math.round(height * getAspectRatio(attachment)), 400)
    return { width: `${width}px`, height: `${height}px` }
  }
  return { width: '280px', height: '180px' }
}

function updateScrollState() {
  const el = scrollContainer.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 10
  canScrollRight.value = el.scrollLeft < el.scrollWidth - el.clientWidth - 10
}

function scrollBy(direction: number) {
  const el = scrollContainer.value
  if (!el || typeof el.scrollBy !== 'function') return
  const amount = el.clientWidth * 0.75
  el.scrollBy({ left: amount * direction, behavior: 'smooth' })
}

/** Open the lightbox on the media-only list at the clicked file's position. */
function openViewer(index: number) {
  const attachment = displayAttachments.value[index]
  if (!attachment) return

  const mediaAttachments = props.attachments.filter((item) => kindOf(item) !== 'file')
  const mediaIndex = mediaAttachments.findIndex((item) => item.id === attachment.id)
  if (mediaIndex >= 0) openLightbox(mediaAttachments, mediaIndex)
}

onMounted(() => {
  nextTick(updateScrollState)
})
</script>

<template>
  <div
    v-if="attachments.length"
    class="attachment-collection"
    :class="{ 'attachment-collection--flush': flush }"
  >
    <div v-if="attachments.length === 1" class="single-attachment">
      <div
        class="relative cursor-pointer overflow-hidden"
        :class="flush ? 'rounded-none' : 'rounded-card'"
        :style="singleAttachmentStyle"
        @click.prevent.stop="openViewer(0)"
      >
        <template v-if="flush && singleAttachment">
          <div class="absolute inset-0" aria-hidden="true">
            <FileImage
              v-if="kindOf(singleAttachment) === 'image'"
              :file="singleAttachment"
              alt=""
              class="h-full w-full scale-110 blur-2xl"
            />
            <div v-else class="h-full w-full bg-base-300" />
          </div>
          <div class="relative h-full w-full">
            <AttachmentItem
              :attachment="singleAttachment"
              :clickable="false"
              :flush="flush"
              fit="contain"
              transparent
              class="h-full w-full"
            />
          </div>
        </template>
        <AttachmentItem
          v-else-if="singleAttachment"
          :attachment="singleAttachment"
          :clickable="false"
          :flush="flush"
          class="h-full w-full"
        />
      </div>
    </div>

    <div v-else class="multi-attachment relative group">
      <div
        ref="scrollContainer"
        class="attachment-scroll flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1"
        :class="flush ? 'px-4 scroll-pl-4 scroll-pr-4' : ''"
        @scroll="updateScrollState"
      >
        <div
          v-for="(attachment, index) in displayAttachments"
          :key="attachment.id"
          class="relative shrink-0 cursor-pointer snap-start overflow-hidden rounded-card"
          :style="getItemStyle(attachment)"
          @click.prevent.stop="openViewer(index)"
        >
          <AttachmentItem :attachment="attachment" :clickable="false" class="h-full w-full" />
          <div class="attachment-counter">{{ index + 1 }}/{{ attachments.length }}</div>
        </div>
      </div>

      <button
        v-if="canScrollLeft"
        type="button"
        class="attachment-arrow attachment-arrow-prev"
        aria-label="Scroll left"
        @click.prevent.stop="scrollBy(-1)"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M5 8 10 3 10.7 3.7 6.4 8 10.7 12.3 10 13z" />
        </svg>
      </button>
      <button
        v-if="canScrollRight"
        type="button"
        class="attachment-arrow attachment-arrow-next"
        aria-label="Scroll right"
        @click.prevent.stop="scrollBy(1)"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M11 8 6 13 5.3 12.3 9.6 8 5.3 3.7 6 3z" />
        </svg>
      </button>
    </div>

    <button
      v-if="attachments.length > maxVisible && !showAll"
      type="button"
      class="btn btn-ghost btn-xs mt-2 gap-1"
      @click.prevent.stop="showAll = true"
    >
      <svg viewBox="0 0 16 16" fill="currentColor" class="size-3" aria-hidden="true">
        <path d="M8 11 3 6 3.7 5.3 8 9.6 12.3 5.3 13 6z" />
      </svg>
      Show {{ attachments.length - maxVisible }} more
    </button>
    <button
      v-else-if="showAll && attachments.length > maxVisible"
      type="button"
      class="btn btn-ghost btn-xs mt-2 gap-1"
      @click.prevent.stop="showAll = false"
    >
      <svg viewBox="0 0 16 16" fill="currentColor" class="size-3" aria-hidden="true">
        <path d="M8 5 13 10 12.3 10.7 8 6.4 3.7 10.7 3 10z" />
      </svg>
      Show less
    </button>
  </div>
</template>
