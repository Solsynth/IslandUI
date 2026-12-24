<script setup lang="ts">
import type { PageFooterProps } from '../types/chrome'

/**
 * The quiet close of a page: a copyright line on the left and a links slot
 * on the right, sitting under a soft top rule. The row wraps on narrow
 * viewports instead of squeezing either side.
 */
const props = withDefaults(defineProps<PageFooterProps>(), {
  copyright: '',
})
</script>

<template>
  <footer
    class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line-soft pt-4 text-2xs text-faint"
  >
    <span v-if="props.copyright">{{ props.copyright }}</span>
    <div v-if="$slots.links" class="ms-auto flex flex-wrap items-center gap-x-4 gap-y-1">
      <slot name="links" />
    </div>
  </footer>
</template>
