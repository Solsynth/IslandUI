<script setup lang="ts">
import { ref } from 'vue'
import { Close16, Search16 } from '@carbon/icons-vue'

/**
 * Capsule search / filter field for toolbars, panels, and sidebar rails.
 */
const props = withDefaults(
  defineProps<{
    placeholder?: string
    label?: string
    clearLabel?: string
    size?: 'md' | 'sm'
  }>(),
  { placeholder: '', label: '', clearLabel: 'Clear search', size: 'md' },
)

const model = defineModel<string>({ default: '' })

const control = ref<HTMLInputElement | null>(null)

function clear() {
  model.value = ''
  control.value?.focus()
}

defineExpose({ focus: () => control.value?.focus() })
</script>

<template>
  <div
    class="search-field"
    :class="props.size === 'sm' ? 'search-field-sm' : ''"
    @click="control?.focus()"
  >
    <Search16 class="search-icon shrink-0" aria-hidden="true" />
    <input
      ref="control"
      v-model="model"
      type="search"
      :placeholder="props.placeholder"
      :aria-label="props.label || props.placeholder"
      autocomplete="off"
      spellcheck="false"
      @keydown.escape="clear"
    />
    <button
      v-if="model"
      type="button"
      class="search-clear"
      :aria-label="props.clearLabel"
      :title="props.clearLabel"
      @click.prevent="clear"
    >
      <Close16 class="size-3" aria-hidden="true" />
    </button>
  </div>
</template>
