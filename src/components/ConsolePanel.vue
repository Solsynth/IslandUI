<script setup lang="ts">
import { useSlots, type Component } from 'vue'

/**
 * A grouped region of a page: a tonal plate with a caption, an optional
 * description and icon, a body, and an optional footer. Separation comes from
 * the surface tone and the space around it, never from a rule inside the body;
 * a table that reaches the panel edge closes itself with its own header rule
 * (`.table-bleed`).
 *
 * `flush` drops the body inset so a full-bleed list can meet the card edge
 * while the header keeps the panel rhythm.
 */
withDefaults(
  defineProps<{
    title?: string
    /** One line of context under the title, in the faint tone. */
    description?: string
    /** Right-aligned count or metadata beside the title. */
    note?: string
    /** Optional glyph tile opening the header. */
    icon?: Component
    tone?: 'default' | 'danger'
    /** Remove the body's inset. */
    flush?: boolean
  }>(),
  {
    title: '',
    description: '',
    note: undefined,
    icon: undefined,
    tone: 'default',
    flush: false,
  },
)

const slots = useSlots()
</script>

<template>
  <section
    class="overflow-hidden rounded-card"
    :class="tone === 'danger' ? 'bg-error/8' : 'bg-base-200/55'"
  >
    <header
      v-if="title || description || note || slots.header"
      class="flex flex-wrap justify-between gap-x-3 gap-y-1 px-5 pb-1.5 pt-4"
      :class="description ? 'items-baseline' : 'items-center'"
    >
      <div
        class="flex min-w-0 flex-1 gap-3"
        :class="description ? 'items-start' : 'items-center'"
      >
        <span
          v-if="icon"
          class="icon-tile"
          :class="tone === 'danger' ? 'icon-tile-error' : 'icon-tile-primary'"
        >
          <component :is="icon" aria-hidden="true" />
        </span>
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-baseline gap-x-2.5">
            <h2
              v-if="title"
              class="text-[12.5px] font-semibold text-base-content"
            >
              {{ title }}
            </h2>
            <span v-if="note" class="shrink-0 font-mono text-[11px] tabular-nums text-faint">
              {{ note }}
            </span>
          </div>
          <p v-if="description" class="mt-1 text-2xs leading-relaxed text-faint">
            {{ description }}
          </p>
        </div>
      </div>
      <div v-if="slots.header" class="ml-auto flex flex-wrap items-center justify-end gap-1.5">
        <slot name="header" />
      </div>
    </header>
    <div
      :class="
        flush
          ? title || description || note || slots.header
            ? 'pb-4'
            : ''
          : 'px-5 py-4'
      "
    >
      <slot />
    </div>
    <footer v-if="slots.footer" class="bg-base-200/40 px-5 py-3">
      <slot name="footer" />
    </footer>
  </section>
</template>
