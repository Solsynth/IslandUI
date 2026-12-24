<script setup lang="ts">
import { computed, ref } from 'vue'

import type { ThemeChoice, ThemeToggleProps } from '../types/chrome'
import { Moon16, Sun16 } from '@carbon/icons-vue'

/**
 * The theme switch. The glyph and accessible name describe the action the
 * press will take, and `aria-pressed` reports whether the dark theme is on.
 */
const props = defineProps<ThemeToggleProps>()

const emit = defineEmits<{
  'update:modelValue': [theme: ThemeChoice]
}>()

const dark = computed(() => props.modelValue === 'dark')
const label = computed(() =>
  dark.value ? 'Switch to light theme' : 'Switch to dark theme',
)

function toggle() {
  emit('update:modelValue', dark.value ? 'light' : 'dark')
}
</script>

<template>
  <button
    type="button"
    class="btn btn-ghost btn-xs theme-toggle px-1.5"
    :title="label"
    :aria-label="label"
    :aria-pressed="dark"
    @click="toggle"
  >
    <Sun16 v-if="dark" class="size-4" aria-hidden="true" />
    <Moon16 v-else class="size-4" aria-hidden="true" />
  </button>
</template>
