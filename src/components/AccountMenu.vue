<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, resolveComponent, watch, type Component } from 'vue'
import UserAvatar from './UserAvatar.vue'

import type { AccountMenuProps } from '../types/chrome'

/**
 * The account control: avatar dropdown when signed in, a primary button when
 * signed out. The menu opens as a `details` dropdown so it keeps native
 * disclosure semantics, then closes on a row press, on sign-out or when the
 * pointer leaves it.
 *
 * Rows with `to` are route links through the host app's RouterLink; `external`
 * rows open in a new tab; `danger` rows take the error tone.
 */
const props = withDefaults(defineProps<AccountMenuProps>(), {
  account: null,
  signInUrl: '',
  items: () => [],
  signInLabel: 'Sign in',
  signOutLabel: 'Sign out',
})

const emit = defineEmits<{
  signout: []
}>()

const routerLink = resolveComponent('RouterLink')
const link = computed(() => routerLink as Component)

const menu = ref<HTMLDetailsElement | null>(null)
const open = ref(false)
const failedAvatar = ref<string | null>(null)

const showAvatar = computed(
  () =>
    Boolean(props.account?.avatar) && failedAvatar.value !== props.account?.avatar,
)

function toggleMenu() {
  open.value = !open.value
}

function closeMenu() {
  open.value = false
}

function onDocumentClick(event: MouseEvent) {
  if (!open.value || menu.value?.contains(event.target as Node)) return
  closeMenu()
}

function onDocumentKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value) return
  closeMenu()
}

function signOut() {
  closeMenu()
  emit('signout')
}

watch(
  () => props.account?.handle,
  () => {
    failedAvatar.value = null
    closeMenu()
  },
)

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <details
    v-if="props.account"
    ref="menu"
    class="dropdown dropdown-end account-menu"
    :open="open"
  >
    <summary
      class="account-trigger flex items-center rounded-control p-0.5"
      :title="props.account.name"
      :aria-label="props.account.name"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click.prevent="toggleMenu"
    >
      <img
        v-if="showAvatar"
        :src="props.account.avatar"
        alt=""
        class="account-avatar"
        @error="failedAvatar = props.account.avatar ?? null"
      />
      <UserAvatar v-else :name="props.account.name" size="sm" />
    </summary>

    <ul
      v-if="open"
      class="menu-plate dropdown-content account-menu-list z-50 mt-2"
      role="menu"
      :aria-label="props.account.name"
    >
      <li class="account-menu-identity" role="none">
        <p class="account-menu-name">{{ props.account.name }}</p>
        <p class="account-menu-handle">@{{ props.account.handle }}</p>
      </li>

      <li v-for="item in props.items" :key="item.key" role="none">
        <a
          v-if="item.to && item.external"
          :href="item.to"
          target="_blank"
          rel="noopener noreferrer"
          class="menu-row"
          :class="{ 'menu-row-danger': item.danger }"
          role="menuitem"
          @click="closeMenu"
        >
          <component :is="item.icon" v-if="item.icon" class="menu-row-icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </a>
        <component
          v-else-if="item.to"
          :is="link"
          :to="item.to"
          class="menu-row"
          :class="{ 'menu-row-danger': item.danger }"
          role="menuitem"
          @click="closeMenu"
        >
          <component :is="item.icon" v-if="item.icon" class="menu-row-icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </component>
        <button
          v-else
          type="button"
          class="menu-row"
          :class="{ 'menu-row-danger': item.danger }"
          role="menuitem"
          @click="closeMenu"
        >
          <component :is="item.icon" v-if="item.icon" class="menu-row-icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </button>
      </li>

      <li class="menu-sep" role="separator" />
      <li role="none">
        <button
          type="button"
          class="menu-row menu-row-danger"
          role="menuitem"
          @click="signOut"
        >
          {{ props.signOutLabel }}
        </button>
      </li>
    </ul>
  </details>

  <a
    v-else-if="props.signInUrl"
    :href="props.signInUrl"
    class="btn btn-primary btn-xs"
  >
    {{ props.signInLabel }}
  </a>
</template>
