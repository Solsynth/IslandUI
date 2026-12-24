<script setup lang="ts">
import { computed } from 'vue'

import { getFileKind, resolveFileUrl } from '../lib/files'
import { useLightbox } from '../lib/lightbox'
import type { FileAttachment } from '../types/media'
import FileImage from './FileImage.vue'

/**
 * One attachment tile: an image through FileImage, a muted video with a play
 * overlay, or an icon card for audio and generic files.
 *
 * Clicking media opens the shared lightbox with this file; clicking a generic
 * file opens its download URL in a new tab. `clickable="false"` lets a parent
 * such as AttachmentGrid own the click and supply a media list.
 */
const props = withDefaults(
  defineProps<{
    /** The file to draw. */
    attachment: FileAttachment
    /** Handle clicks and open media or the download. */
    clickable?: boolean
    /** Full-bleed presentation: no corner rounding. */
    flush?: boolean
    /** How image and video fill the box; `contain` letterboxes. */
    fit?: 'cover' | 'contain'
    /** Leave the surface transparent so a backdrop shows through. */
    transparent?: boolean
  }>(),
  {
    clickable: true,
    flush: false,
    fit: 'cover',
    transparent: false,
  },
)

const emit = defineEmits<{ click: [] }>()

const { open: openLightbox } = useLightbox()

const fileUrl = computed(() => resolveFileUrl(props.attachment))
const kind = computed(() => getFileKind(props.attachment.mimeType, props.attachment.name))

function handleClick() {
  if (!props.clickable) {
    emit('click')
    return
  }

  if (kind.value !== 'file') {
    openLightbox([props.attachment], 0)
    return
  }

  if (fileUrl.value) {
    window.open(fileUrl.value, '_blank', 'noopener,noreferrer')
  }
}
</script>

<template>
  <div
    class="attachment-item"
    :class="[
      props.clickable ? 'cursor-pointer' : '',
      props.flush ? 'rounded-none' : 'rounded-card',
      props.transparent ? 'bg-transparent' : 'bg-raised',
      props.fit === 'contain' ? 'attachment-item-contain' : '',
    ]"
    @click="handleClick"
  >
    <template v-if="kind === 'image'">
      <FileImage :file="attachment" :alt="attachment.name" class="h-full w-full">
        <template #fallback>
          <div class="attachment-fallback">
            <svg viewBox="0 0 32 32" fill="currentColor" class="size-10 text-faint" aria-hidden="true">
              <path d="M19,14a3,3,0,1,0-3-3A3,3,0,0,0,19,14Zm0-4a1,1,0,1,1-1,1A1,1,0,0,1,19,10Z" />
              <path d="M26,4H6A2,2,0,0,0,4,6V26a2,2,0,0,0,2,2H26a2,2,0,0,0,2-2V6A2,2,0,0,0,26,4Zm0,22H6V20l5-5,5.59,5.59a2,2,0,0,0,2.82,0L21,19l5,5Zm0-4.83-3.59-3.59a2,2,0,0,0-2.82,0L18,19.17l-5.59-5.59a2,2,0,0,0-2.82,0L6,17.17V6H26Z" />
            </svg>
            <span class="attachment-fallback-name">{{ attachment.name }}</span>
          </div>
        </template>
      </FileImage>
    </template>

    <template v-else-if="kind === 'video'">
      <div class="relative h-full w-full">
        <video
          v-if="fileUrl"
          :src="fileUrl"
          class="attachment-media"
          preload="metadata"
          playsinline
        />
        <div class="attachment-video-overlay">
          <div class="flex flex-col items-center gap-2">
            <span class="attachment-play">
              <svg viewBox="0 0 32 32" fill="currentColor" class="size-6 text-white" aria-hidden="true">
                <path d="M7,28a1,1,0,0,1-1-1V5a1,1,0,0,1,1.4819-.8763l20,11a1,1,0,0,1,0,1.7525l-20,11A1.0005,1.0005,0,0,1,7,28Z" />
              </svg>
            </span>
            <span class="attachment-video-name">{{ attachment.name }}</span>
          </div>
        </div>
      </div>
    </template>

    <template v-else-if="kind === 'audio'">
      <div class="attachment-fallback">
        <svg viewBox="0 0 32 32" fill="currentColor" class="size-10 text-faint" aria-hidden="true">
          <path d="M25,16V15A9,9,0,0,0,7,15v1A5,5,0,0,0,7,26H9V15a7,7,0,0,1,14,0V26h2a5,5,0,0,0,0-10ZM4,21a3,3,0,0,1,3-3v6A3,3,0,0,1,4,21Zm21,3V18a3,3,0,0,1,0,6Z" />
        </svg>
        <span class="attachment-fallback-name">{{ attachment.name }}</span>
      </div>
    </template>

    <template v-else>
      <div class="attachment-fallback">
        <svg viewBox="0 0 32 32" fill="currentColor" class="size-10 text-faint" aria-hidden="true">
          <path d="M25.7,9.3l-7-7C18.5,2.1,18.3,2,18,2H8C6.9,2,6,2.9,6,4v24c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V10C26,9.7,25.9,9.5,25.7,9.3z M18,4.4l5.6,5.6H18V4.4z M24,28H8V4h8v6c0,1.1,0.9,2,2,2h6V28z" />
          <path d="M10 22H22V24H10z" />
          <path d="M10 16H22V18H10z" />
        </svg>
        <span class="attachment-fallback-name">{{ attachment.name }}</span>
      </div>
    </template>
  </div>
</template>
