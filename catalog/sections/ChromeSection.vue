<script setup lang="ts">
import { ref } from 'vue'
import {
  Catalog16,
  Document16,
  Folder16,
  HelpDesk16,
  SettingsAdjust16,
  User16,
} from '@carbon/icons-vue'

import AccountMenu from '../../src/components/AccountMenu.vue'
import AppBar from '../../src/components/AppBar.vue'
import AppBarNav from '../../src/components/AppBarNav.vue'
import BrandLockup from '../../src/components/BrandLockup.vue'
import LocaleSwitch from '../../src/components/LocaleSwitch.vue'
import PageFooter from '../../src/components/PageFooter.vue'
import ThemeToggle from '../../src/components/ThemeToggle.vue'
import type {
  AccountMenuItem,
  AppBarNavItem,
  LocaleOption,
  ThemeChoice,
} from '../../src/types/chrome'
import SpecEntry from '../components/SpecEntry.vue'

const theme = ref<ThemeChoice>('light')
const locale = ref('en')
const activeNav = ref('drive')

const locales: LocaleOption[] = [
  { value: 'en', label: 'English' },
  { value: 'zh-CN', label: '中文' },
]

const navItems: AppBarNavItem[] = [
  { key: 'drive', label: 'Drive', icon: Folder16 },
  { key: 'catalog', label: 'Catalog', icon: Catalog16 },
  { key: 'settings', label: 'Settings', icon: SettingsAdjust16 },
]

const account = {
  name: 'Ada Lovelace',
  handle: 'ada',
}

const accountItems: AccountMenuItem[] = [
  { key: 'profile', label: 'Profile', icon: User16 },
  { key: 'docs', label: 'Documentation', icon: Document16, to: 'https://docs.solian.app', external: true },
  { key: 'support', label: 'Support', icon: HelpDesk16 },
  { key: 'delete', label: 'Delete account', danger: true },
]

const propRows = [
  ['BrandLockup', 'name, tagline?, src?', 'string, string, string', 'required name', 'Tinted mark tile, bold wordmark and faint tagline. The wordmark links nothing; wrap it in a RouterLink at the call site.'],
  ['AppBar', 'sticky', 'boolean', 'true', 'Pins the bar to the top. With claimed="scroll" it claims its plate after 4 px of page scroll.'],
  ['AppBar', 'claimed', "'scroll' | 'always' | 'never'", "'scroll'", 'The plate fades in on scroll, stays on, or is never drawn.'],
  ['AppBar', 'slots', 'start, default, actions', '—', 'start carries the drawer toggle and brand; default carries nav or search; actions is the right rail.'],
  ['AppBarNav', 'items', 'AppBarNavItem[]', 'required', 'key, label, optional icon, optional to, visible and active. Entries scroll horizontally and never wrap.'],
  ['AccountMenu', 'account', '{ name, handle, avatar? } | null', 'null', 'Signed in renders the avatar dropdown; signed out renders the sign-in button.'],
  ['AccountMenu', 'signInUrl, signInLabel, signOutLabel', 'string', "'', 'Sign in', 'Sign out'", 'Sign-in destination and the two labels. The sign-out row emits signout and closes the menu.'],
  ['AccountMenu', 'items', 'AccountMenuItem[]', '[]', 'key, label, icon?, to?, external?, danger?. External rows open a new tab; danger rows take the error tone.'],
  ['ThemeToggle', 'modelValue', "'light' | 'dark'", 'required', 'The active theme. The button describes the action it will take and emits update:modelValue.'],
  ['LocaleSwitch', 'locales, modelValue', 'LocaleOption[], string', 'required', 'Compact native select with a screen-reader label. Emits update:modelValue on change.'],
  ['PageFooter', 'copyright?, links slot', 'string', "''", 'One faint 2xs row under a soft top rule; the links slot sits opposite the copyright and wraps on mobile.'],
] as const
</script>

<template>
  <!-- 13 Chrome -->
  <section id="chrome" class="cat-section" data-nav>
    <header class="cat-section-head">
      <span class="cat-section-num">13</span>
      <div>
        <h2>App chrome</h2>
        <p class="cat-section-lede">
          The bar is the one persistent surface: a brand lockup names the product, the shelf strip
          names where you are, and the right rail carries the three controls a reader needs at any
          scroll position. The bar stays transparent at rest and claims a plate once the page moves.
        </p>
      </div>
    </header>

    <SpecEntry
      mark="13.1"
      title="AppBar, navigation and account"
      note="Try the theme and language controls. The nav marks one current entry and emits select for local switches; route entries render through RouterLink."
    >
      <div class="cat-stage" style="padding: 0; overflow: hidden">
        <AppBar :sticky="false" claimed="always">
          <template #start>
            <BrandLockup name="SOLAR NETWORK" tagline="Console" />
          </template>

          <AppBarNav
            :items="
              navItems.map((item) => ({ ...item, active: activeNav === item.key }))
            "
            aria-label="Demo sections"
            @select="activeNav = $event.key"
          />

          <template #actions>
            <ThemeToggle v-model="theme" />
            <LocaleSwitch v-model="locale" :locales="locales" />
            <AccountMenu
              :account="account"
              :items="accountItems"
              sign-out-label="Sign out"
            />
          </template>
        </AppBar>

        <div class="flex flex-wrap items-center justify-between gap-4 px-page py-5 sm:px-page-wide">
          <div>
            <p class="eyebrow">Current section</p>
            <p class="mt-1 text-sm font-semibold text-base-content">{{ activeNav }}</p>
            <p class="mt-1 text-2xs text-faint">
              Theme {{ theme }} · locale {{ locale }}
            </p>
          </div>
          <div class="cat-row">
            <span class="cat-label" style="margin: 0">signed out</span>
            <AccountMenu
              :account="null"
              sign-in-url="/sign-in"
              sign-in-label="Sign in"
            />
          </div>
        </div>

        <div class="px-page pb-5 sm:px-page-wide">
          <PageFooter copyright="© 2026 Solar Network">
            <template #links>
              <a href="#chrome" class="transition-colors hover:text-dim">Terms</a>
              <a href="#chrome" class="transition-colors hover:text-dim">Privacy</a>
              <a href="#chrome" class="transition-colors hover:text-dim">Status</a>
            </template>
          </PageFooter>
        </div>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="13.2"
      title="Props and slots"
      note="Every chrome control reads its colours, radii and motion from theme.css, so switching the theme repaints the whole bar without a second stylesheet."
    >
      <div class="cat-table-scroll">
        <table class="ledger cat-ledger-start">
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in propRows" :key="`${row[0]}-${row[1]}`">
              <td class="font-semibold text-base-content">{{ row[0] }}</td>
              <td><code class="cat-token">{{ row[1] }}</code></td>
              <td><code class="cat-token">{{ row[2] }}</code></td>
              <td><code class="cat-token">{{ row[3] }}</code></td>
              <td>{{ row[4] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SpecEntry>
  </section>
</template>
