<script setup lang="ts">
import { UnLazyImage } from '@unlazy/vue/components'
import { computed, ref, watch } from 'vue'

import { getAspectRatio, getBlurhash, resolveFileUrl } from '../lib/files'
import type { FileAttachment } from '../types/media'

/**
 * A Drive picture that fills its box: the lazy-loaded bytes, a blurhash
 * placeholder while they travel, and a skeleton until the first paint.
 *
 * Source precedence is a direct `src`, then a file's absolute `url`, then a
 * URL derived from its id (the thumbnail variant when the drive reports one).
 * A reference with no image at all renders the `fallback` slot, so callers
 * drawing an avatar or a card can supply their own icon or initials.
 */
const props = withDefaults(
  defineProps<{
    /** Solian file reference whose id or URL addresses the picture. */
    file?: FileAttachment | null
    /** Direct image URL; takes precedence over `file`. */
    src?: string
    /** Alternative text for the picture. */
    alt?: string
    /** Loading strategy for the underlying image. */
    loading?: 'lazy' | 'eager'
  }>(),
  { file: null, src: '', alt: '', loading: 'lazy' },
)

const loaded = ref(false)
const failed = ref(false)

const imageSrc = computed(() => {
  if (props.src) return props.src
  if (!props.file) return ''
  return resolveFileUrl(props.file, props.file.hasThumbnail ? 'thumbnail' : undefined)
})

const blurhashValue = computed(() => getBlurhash(props.file))

// The ratio lets the blurhash decoder fill the box without waiting for layout.
const placeholderRatio = computed(() => (props.file ? getAspectRatio(props.file) : undefined))

// A recycled element must fade and show its skeleton again for a new source.
watch(imageSrc, () => {
  loaded.value = false
  failed.value = false
})

function handleImageLoad() {
  loaded.value = true
}

function handleImageError() {
  failed.value = true
}
</script>

<template>
  <div v-if="imageSrc && !failed" class="file-image" :class="{ 'is-loaded': loaded }">
    <span v-if="!loaded" class="file-image-skeleton skeleton" aria-hidden="true" />
    <UnLazyImage
      :src="imageSrc"
      :alt="alt"
      :blurhash="blurhashValue"
      :placeholder-ratio="placeholderRatio"
      :loading="loading"
      decoding="async"
      class="file-image-img"
      @image-load="handleImageLoad"
      @image-error="handleImageError"
    />
  </div>
  <slot v-else name="fallback" />
</template>
