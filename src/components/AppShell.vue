<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, watch } from 'vue'
import { Close16 } from '@carbon/icons-vue'

import { SHELL_COLLAPSED_KEY } from '../types/shell'

/**
 * The console shell: a sticky titlebar over a desktop sidebar that collapses
 * to an icon rail, and a fixed mobile drawer with a backdrop. The titlebar
 * slot carries the app bar; the sidebar slot carries SideNav and any footer.
 * Content scrolls on its own while the titlebar and sidebar stay put.
 */
const props = withDefaults(
  defineProps<{
    /** Whether the mobile drawer is open; supports `v-model:sidebar-open`. */
    sidebarOpen?: boolean
    /** Whether the desktop sidebar is collapsed to an icon rail; supports `v-model:collapsed`. */
    collapsed?: boolean
  }>(),
  {
    sidebarOpen: false,
    collapsed: false,
  },
)

const emit = defineEmits<{
  'update:sidebarOpen': [open: boolean]
  'update:collapsed': [collapsed: boolean]
}>()

// SideNav reads the rail state through inject, so a collapsed shell shrinks
// its labels without every caller repeating the prop.
provide(
  SHELL_COLLAPSED_KEY,
  computed(() => props.collapsed),
)

function closeSidebar() {
  if (props.sidebarOpen) emit('update:sidebarOpen', false)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !props.sidebarOpen) return
  event.preventDefault()
  closeSidebar()
}

// The page under an open drawer must not scroll behind it on a touch screen.
let previousOverflow: string | null = null

function applyScrollLock(locked: boolean) {
  if (typeof document === 'undefined') return
  if (locked) {
    if (previousOverflow === null) previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else if (previousOverflow !== null) {
    document.body.style.overflow = previousOverflow
    previousOverflow = null
  }
}

watch(
  () => props.sidebarOpen,
  (open) => applyScrollLock(open),
  { immediate: true },
)

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  applyScrollLock(false)
})
</script>

<template>
  <div class="app-shell" :class="{ 'is-collapsed': collapsed }">
    <header v-if="$slots.titlebar" class="app-shell-titlebar">
      <slot name="titlebar" />
    </header>

    <div class="app-shell-body">
      <aside
        v-if="$slots.sidebar || $slots.sidebarFooter"
        class="app-shell-sidebar"
        :class="{ 'is-open': sidebarOpen, 'is-collapsed': collapsed }"
        role="dialog"
        aria-modal="true"
        aria-label="Sidebar"
      >
        <div class="app-shell-drawer-head">
          <span class="app-shell-drawer-label">Navigation</span>
          <button
            type="button"
            class="app-shell-close"
            aria-label="Close sidebar"
            @click="closeSidebar"
          >
            <Close16 aria-hidden="true" />
          </button>
        </div>

        <div class="app-shell-sidebar-body">
          <slot name="sidebar" />
        </div>

        <div v-if="$slots.sidebarFooter" class="app-shell-sidebar-footer">
          <slot name="sidebarFooter" />
        </div>
      </aside>

      <button
        v-if="sidebarOpen"
        type="button"
        class="app-shell-backdrop"
        aria-label="Close sidebar"
        @click="closeSidebar"
      />

      <main class="app-shell-content">
        <slot />
      </main>
    </div>
  </div>
</template>
