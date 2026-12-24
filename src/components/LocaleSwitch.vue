<script setup lang="ts">
import { useId } from 'vue'

import type { LocaleSwitchProps } from '../types/chrome'

/**
 * A compact native language picker for the app bar or footer. It keeps the
 * native select behaviour — keyboard, screen readers and mobile pickers — and
 * wears the console's control shape at the smallest tier.
 */
const props = withDefaults(defineProps<LocaleSwitchProps>(), {
  label: 'Language',
})

const emit = defineEmits<{
  'update:modelValue': [locale: string]
}>()

const selectId = useId()

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value)
}
</script>

<template>
  <span class="locale-switch">
    <label :for="selectId" class="sr-only">{{ props.label }}</label>
    <select
      :id="selectId"
      class="select select-xs control-select"
      :value="props.modelValue"
      @change="onChange"
    >
      <option v-for="locale in props.locales" :key="locale.value" :value="locale.value">
        {{ locale.label }}
      </option>
    </select>
  </span>
</template>
