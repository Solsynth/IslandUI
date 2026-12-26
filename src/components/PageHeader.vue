<script setup lang="ts">
/**
 * Page title block. The heading is the only display type on the page, so it
 * carries the size; the description is `.voice` because it explains rather
 * than labels.
 */
defineProps<{
  title: string
  eyebrow?: string
  description?: string
}>()
</script>

<template>
  <header class="mb-7 flex flex-wrap items-start justify-between gap-4">
    <div class="flex min-w-0 items-start gap-4">
      <slot name="leading" />
      <div class="min-w-0">
        <p v-if="eyebrow" class="eyebrow mb-1">{{ eyebrow }}</p>
        <h1 class="title text-[1.65rem] leading-[1.12] tracking-[-0.02em] text-base-content sm:text-[2rem]">
          {{ title }}
        </h1>
        <p v-if="description" class="voice mt-2 max-w-[58ch] text-[13px]">
          {{ description }}
        </p>
        <slot name="meta" />
      </div>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>
