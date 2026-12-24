<script setup lang="ts">
import { Plug16 } from '@carbon/icons-vue'
import { computed, ref } from 'vue'

import type { BrandLockupProps } from '../types/chrome'

/**
 * The product lockup: a tinted mark tile, a bold wordmark and an optional
 * faint tagline. The wordmark links nothing on its own; wrap the lockup in a
 * RouterLink at the call site.
 *
 * A supplied picture falls back to the library glyph when it fails to load,
 * with the failure latch keyed on the URL, so a replaced picture retries.
 */
const props = withDefaults(defineProps<BrandLockupProps>(), {
  tagline: '',
  src: '',
})

const failedSrc = ref<string | null>(null)

const showImage = computed(() => Boolean(props.src) && failedSrc.value !== props.src)
</script>

<template>
  <span class="brand-lockup">
    <span class="brand-mark" aria-hidden="true">
      <img
        v-if="showImage"
        :src="props.src"
        alt=""
        @error="failedSrc = props.src ?? null"
      />
      <Plug16 v-else />
    </span>
    <span class="brand-copy">
      <span class="brand-name">{{ props.name }}</span>
      <span v-if="props.tagline" class="brand-tagline">{{ props.tagline }}</span>
    </span>
  </span>
</template>
