<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { getFileUrl } from '../lib/files'
import type { FileAttachment } from '../types/media'

/**
 * A Drive picture cropped to fill its box, for avatars, covers and row
 * thumbnails.
 *
 * A grid attachment is drawn at the file's own aspect ratio, which is wrong
 * here: the picture would sit in a band at the top of a square and leave the
 * element's surface showing. A mark only needs the bytes, so it addresses the
 * file id directly and lets `object-fit` crop. The id is the durable half of a
 * reference; a stored URL is the drive's answer at one moment and stops
 * working once re-signed. The default slot is the caller's fallback for a
 * missing or broken file.
 */
const props = defineProps<{
  /** Solian file reference to draw. */
  file?: FileAttachment | null
  /** Alternative text; decorative art passes nothing. */
  alt?: string
}>()

const failed = ref(false)

const url = computed(() => {
  const file = props.file
  if (!file) return ''
  // Prefer the id so a re-signed or origin-bound URL cannot pin the mark.
  return file.id ? getFileUrl(file.id) : (file.url ?? '')
})

// A reference swapped in place gets a fresh attempt instead of inheriting
// the previous failure.
watch(url, () => {
  failed.value = false
})
</script>

<template>
  <img
    v-if="url && !failed"
    :src="url"
    :alt="alt ?? ''"
    loading="lazy"
    decoding="async"
    class="h-full w-full object-cover"
    @error="failed = true"
  />
  <slot v-else />
</template>
