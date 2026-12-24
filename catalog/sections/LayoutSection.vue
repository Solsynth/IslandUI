<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Folder16,
  Menu16,
  SettingsAdjust16,
  Share16,
  SidePanelClose16,
  SidePanelOpen16,
  TrashCan16,
} from '@carbon/icons-vue'

import AppShell from '../../src/components/AppShell.vue'
import SideNav from '../../src/components/SideNav.vue'
import type { SideNavItem } from '../../src/types/shell'
import SpecEntry from '../components/SpecEntry.vue'

const drawerOpen = ref(false)
const collapsed = ref(false)
const activeKey = ref('drive')

const navItems = computed<SideNavItem[]>(() => [
  { key: 'drive', label: 'Drive', icon: Folder16, active: activeKey.value === 'drive' },
  { key: 'shared', label: 'Shared', icon: Share16, active: activeKey.value === 'shared' },
  { key: 'recycle', label: 'Recycle', icon: TrashCan16, active: activeKey.value === 'recycle' },
  {
    key: 'settings',
    label: 'Settings',
    icon: SettingsAdjust16,
    active: activeKey.value === 'settings',
  },
])

const propRows = [
  [
    'AppShell · sidebarOpen',
    'boolean',
    'false',
    'Mobile drawer state. Backdrop click, Escape and the close button emit update:sidebarOpen; pair with v-model:sidebar-open.',
  ],
  [
    'AppShell · collapsed',
    'boolean',
    'false',
    'Collapses the desktop sidebar to a 3.5rem icon rail. SideNav reads the state through island:shell-collapsed; pair with v-model:collapsed.',
  ],
  [
    'AppShell · slots',
    'titlebar, sidebar, sidebarFooter, default',
    '—',
    'The sticky titlebar carries an app bar; the sidebar slot carries SideNav; default is the independently scrolling content area.',
  ],
  [
    'SideNav · items',
    'SideNavItem[]',
    'required',
    'Rows in display order: key, label, optional icon, optional route to, visible, and active for local switches.',
  ],
  [
    'SideNav · visible',
    'boolean',
    'true',
    'Set visible: false to omit a row without rebuilding the list.',
  ],
  [
    'SideNav · footer',
    'slot',
    '—',
    'Pinned to the bottom of the rail, for a marketplace link or account summary.',
  ],
] as const
</script>

<template>
  <!-- 14 Layout -->
  <section id="layout" class="cat-section" data-nav>
    <header class="cat-section-head">
      <span class="cat-section-num">14</span>
      <div>
        <h2>Layout</h2>
        <p class="cat-section-lede">
          A console shell holds a sticky titlebar over an independently scrolling page. The desktop
          sidebar collapses to an icon rail; below 64rem it becomes a fixed drawer with a backdrop.
        </p>
      </div>
    </header>

    <SpecEntry
      mark="14.1"
      title="AppShell and SideNav"
      note="The titlebar slot takes any app bar (the Chrome section owns the AppBar pieces). Try the collapse button on desktop and the menu button when the preview is narrow."
    >
      <div class="cat-stage" style="padding: 0">
        <div style="height: 34rem; overflow: hidden; border-radius: var(--radius-card)">
          <AppShell
            v-model:sidebar-open="drawerOpen"
            v-model:collapsed="collapsed"
            style="height: 100%"
          >
            <template #titlebar>
              <div class="flex h-14 items-center gap-2 px-3 sm:px-4">
                <button
                  type="button"
                  class="btn btn-ghost btn-xs px-1.5 lg:hidden"
                  aria-label="Open sidebar"
                  @click="drawerOpen = true"
                >
                  <Menu16 aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="btn btn-ghost btn-xs hidden px-1.5 lg:inline-flex"
                  :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                  :title="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
                  :aria-expanded="!collapsed"
                  aria-controls="layout-demo-sidebar"
                  @click="collapsed = !collapsed"
                >
                  <SidePanelOpen16 v-if="collapsed" aria-hidden="true" />
                  <SidePanelClose16 v-else aria-hidden="true" />
                </button>
                <strong class="text-sm font-bold tracking-[-0.015em]">Express</strong>
                <span class="hidden text-[11px] text-faint sm:inline">Console</span>
                <span class="ml-auto text-2xs text-faint">Layout preview</span>
              </div>
            </template>

            <template #sidebar>
              <SideNav
                id="layout-demo-sidebar"
                :items="navItems"
                @select="activeKey = $event.key"
              >
                <template #footer>
                  <p class="px-2 py-1 text-2xs leading-relaxed text-faint">
                    Marketplace stays one click away from every workspace.
                  </p>
                </template>
              </SideNav>
            </template>

            <template #sidebarFooter>
              <p class="px-1 text-2xs text-faint">Signed in as Ada</p>
            </template>

            <div class="mx-auto max-w-[720px]">
              <p class="eyebrow">Drive</p>
              <h3 class="title mt-2 text-xl">{{ activeKey }}</h3>
              <p class="voice mt-2.5">
                Content scrolls inside the shell while the titlebar and sidebar stay put. On a narrow
                viewport the same sidebar slides in as a modal drawer, locks the page behind it, and
                closes from the backdrop, Escape or its close button.
              </p>
              <div class="plate mt-5 p-5">
                <p class="text-xs leading-relaxed text-dim" style="margin: 0">
                  The rail shows one active row at a time with a tonal fill and a signal-colored
                  glyph. Collapsing it hides labels visually while keeping each row's accessible
                  name. Reduced-motion preferences drop every slide and width transition.
                </p>
              </div>
            </div>
          </AppShell>
        </div>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="14.2"
      title="Props and slots"
      note="Shell layout stays structural: apps own their routing, stores and titlebar contents, and pass only the navigation rows."
    >
      <div class="cat-table-scroll">
        <table class="ledger cat-ledger-start">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Behaviour</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in propRows" :key="row[0]">
              <td>
                <code class="font-mono text-[11.5px] text-base-content">{{ row[0] }}</code>
              </td>
              <td class="text-dim">{{ row[1] }}</td>
              <td class="mono-id">{{ row[2] }}</td>
              <td class="text-dim">{{ row[3] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SpecEntry>
  </section>
</template>
