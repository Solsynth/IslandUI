<script setup lang="ts">
import { computed, resolveComponent, type Component } from 'vue'

import type { AppBarNavItem, AppBarNavProps } from '../types/chrome'

/**
 * The horizontal shelf strip. An entry with `to` is a route link through the
 * host app's RouterLink; one without is a button for a local view switch, and
 * reports `select` so the page can move its own active key.
 *
 * Entries scroll horizontally instead of wrapping and never shrink, so a
 * narrow header keeps every destination reachable in one row.
 */
const props = defineProps<AppBarNavProps>()

const emit = defineEmits<{
  select: [item: AppBarNavItem]
}>()

// Resolved during setup against the host app's global registrations
// (vue-router installs RouterLink there; Nuxt does the same).
const routerLink = resolveComponent('RouterLink')
const link = computed(() => routerLink as Component)

const visibleItems = computed(() => props.items.filter((item) => item.visible !== false))
</script>

<template>
  <nav class="app-nav scrollbar-none">
    <component
      :is="item.to ? link : 'button'"
      v-for="item in visibleItems"
      :key="item.key"
      class="nav-tab"
      :class="{ 'nav-tab-active': item.active }"
      :to="item.to"
      :type="item.to ? undefined : 'button'"
      :aria-current="item.active ? 'page' : undefined"
      :active-class="item.to ? 'nav-tab-active' : undefined"
      @click="emit('select', item)"
    >
      <component :is="item.icon" v-if="item.icon" class="nav-tab-icon" aria-hidden="true" />
      <span>{{ item.label }}</span>
    </component>
  </nav>
</template>
