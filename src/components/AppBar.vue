<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import type { AppBarProps } from '../types/chrome'

/**
 * The chrome strip above the page. It is transparent at rest and claims a
 * tonal plate once the page moves, so the reader sees where the page's top
 * went without a progress bar or a jump.
 *
 * Slots: `start` holds the drawer toggle and brand, the default slot holds
 * the centre navigation or search, and `actions` holds the right rail.
 */
const props = withDefaults(defineProps<AppBarProps>(), {
  sticky: true,
  claimed: 'scroll',
})

const scrolled = ref(false)

const isClaimed = computed(
  () =>
    props.claimed === 'always' ||
    (props.sticky && props.claimed === 'scroll' && scrolled.value),
)

let listening = false

function readScroll() {
  scrolled.value = window.scrollY > 4
}

onMounted(() => {
  if (typeof window === 'undefined') return
  if (!props.sticky || props.claimed !== 'scroll') return
  listening = true
  readScroll()
  window.addEventListener('scroll', readScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (!listening || typeof window === 'undefined') return
  window.removeEventListener('scroll', readScroll)
})
</script>

<template>
  <header
    :class="[
      'app-bar',
      {
        'app-bar-static': !props.sticky,
        'is-claimed': isClaimed,
      },
    ]"
  >
    <div
      class="mx-auto flex h-14 w-full max-w-7xl items-center gap-4 px-page sm:px-page-wide"
    >
      <div v-if="$slots.start" class="flex shrink-0 items-center gap-2.5">
        <slot name="start" />
      </div>
      <div class="flex min-w-0 flex-1 items-center gap-2">
        <slot />
      </div>
      <div v-if="$slots.actions" class="flex shrink-0 items-center gap-1.5">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>
