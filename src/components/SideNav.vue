<script setup lang="ts">
import { computed, inject, resolveComponent, unref, type Component, type ComputedRef } from 'vue'

import { SHELL_COLLAPSED_KEY, type SideNavItem } from '../types/shell'

/**
 * Vertical navigation for the console sidebar. A row with `to` is a route
 * link resolved through the host app's global RouterLink; a row without one
 * is a button for a local view switch. The active row takes a tonal fill and
 * `aria-current="page"`.
 *
 * When the enclosing AppShell collapses to an icon rail, labels are hidden
 * and each row keeps its name through `aria-label` and `title`.
 */
const props = defineProps<{
  /** Rows in display order; entries with `visible: false` are omitted. */
  items: SideNavItem[]
}>()

const emit = defineEmits<{
  select: [item: SideNavItem]
}>()

const injectedCollapsed = inject<ComputedRef<boolean> | boolean>(SHELL_COLLAPSED_KEY, false)
const collapsed = computed(() => Boolean(unref(injectedCollapsed)))

// Resolved during setup against the host app's global registrations
// (vue-router installs RouterLink there; Nuxt does the same).
const routerLink = resolveComponent('RouterLink')
const link = computed(() => routerLink as Component)

const visibleItems = computed(() => props.items.filter((item) => item.visible !== false))
</script>

<template>
  <nav class="side-nav" :class="{ 'is-collapsed': collapsed }">
    <ul class="side-nav-list">
      <li v-for="item in visibleItems" :key="item.key">
        <component
          :is="item.to ? link : 'button'"
          class="side-nav-item"
          :class="{ 'is-active': item.active }"
          :to="item.to"
          :type="item.to ? undefined : 'button'"
          :aria-current="item.active ? 'page' : undefined"
          :aria-label="collapsed ? item.label : undefined"
          :title="collapsed ? item.label : undefined"
          @click="emit('select', item)"
        >
          <component
            :is="item.icon"
            v-if="item.icon"
            class="side-nav-icon"
            aria-hidden="true"
          />
          <span v-show="!collapsed" class="side-nav-label">{{ item.label }}</span>
        </component>
      </li>
    </ul>

    <div v-if="$slots.footer" class="side-nav-footer">
      <slot name="footer" />
    </div>
  </nav>
</template>
