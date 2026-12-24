import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, nextTick } from 'vue'

import AccountMenu from '../components/AccountMenu.vue'
import AppBar from '../components/AppBar.vue'
import AppBarNav from '../components/AppBarNav.vue'
import BrandLockup from '../components/BrandLockup.vue'
import LocaleSwitch from '../components/LocaleSwitch.vue'
import PageFooter from '../components/PageFooter.vue'
import ThemeToggle from '../components/ThemeToggle.vue'
import type { AppBarNavItem } from '../types/chrome'

const LinkStub = defineComponent({
  props: { to: { type: String, default: '' } },
  template: '<a :href="to" @click.prevent><slot /></a>',
})

const Glyph = defineComponent({
  template: '<svg aria-hidden="true" />',
})

const linkGlobals = { components: { RouterLink: LinkStub } }

const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY')

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', { configurable: true, value })
}

afterEach(() => {
  if (originalScrollY) Object.defineProperty(window, 'scrollY', originalScrollY)
  else setScrollY(0)
})

describe('BrandLockup', () => {
  it('renders a tinted mark, bold name and optional tagline', async () => {
    const wrapper = mount(BrandLockup, {
      props: { name: 'Island UI', tagline: 'Solar Network', src: '/mark.png' },
    })
    expect(wrapper.classes()).toContain('brand-lockup')
    expect(wrapper.find('.brand-mark img').attributes('src')).toBe('/mark.png')
    expect(wrapper.find('.brand-name').text()).toBe('Island UI')
    expect(wrapper.find('.brand-tagline').text()).toBe('Solar Network')

    await wrapper.find('.brand-mark img').trigger('error')
    expect(wrapper.find('.brand-mark img').exists()).toBe(false)
    expect(wrapper.find('.brand-mark svg').exists()).toBe(true)

    const bare = mount(BrandLockup, { props: { name: 'Island UI' } })
    expect(bare.find('.brand-mark svg').exists()).toBe(true)
    expect(bare.find('.brand-tagline').exists()).toBe(false)
  })
})

describe('AppBar', () => {
  it('is sticky and claims its plate after the page moves', async () => {
    setScrollY(0)
    const wrapper = mount(AppBar, {
      slots: {
        start: '<button>Menu</button>',
        default: '<nav>Primary</nav>',
        actions: '<button>Account</button>',
      },
    })
    const header = wrapper.find('header')
    expect(header.classes()).toContain('app-bar')
    expect(header.classes()).not.toContain('app-bar-static')
    expect(header.classes()).not.toContain('is-claimed')
    expect(wrapper.find('.h-14').exists()).toBe(true)
    expect(wrapper.text()).toContain('Menu')
    expect(wrapper.text()).toContain('Primary')
    expect(wrapper.text()).toContain('Account')

    setScrollY(12)
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.classes()).toContain('is-claimed')

    setScrollY(2)
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.classes()).not.toContain('is-claimed')
    wrapper.unmount()
  })

  it('supports always, never and non-sticky bars', () => {
    const always = mount(AppBar, { props: { claimed: 'always' } })
    expect(always.find('header').classes()).toContain('is-claimed')

    setScrollY(40)
    const never = mount(AppBar, { props: { claimed: 'never' } })
    expect(never.find('header').classes()).not.toContain('is-claimed')

    const staticBar = mount(AppBar, { props: { sticky: false } })
    expect(staticBar.find('header').classes()).toContain('app-bar-static')
    expect(staticBar.find('header').classes()).not.toContain('is-claimed')
  })
})

describe('AppBarNav', () => {
  const items: AppBarNavItem[] = [
    { key: 'overview', label: 'Overview', icon: Glyph, active: true },
    { key: 'releases', label: 'Releases', to: '/releases' },
    { key: 'hidden', label: 'Hidden', visible: false },
  ]

  it('renders visible entries and marks the active one', () => {
    const wrapper = mount(AppBarNav, {
      props: { items },
      global: linkGlobals,
    })
    const tabs = wrapper.findAll('.nav-tab')
    expect(tabs).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Hidden')

    const active = tabs[0]!
    expect(active.element.tagName).toBe('BUTTON')
    expect(active.classes()).toContain('nav-tab-active')
    expect(active.attributes('aria-current')).toBe('page')
    expect(active.find('svg').exists()).toBe(true)

    const route = tabs[1]!
    expect(route.element.tagName).toBe('A')
    expect(route.attributes('href')).toBe('/releases')
    expect(route.classes()).not.toContain('nav-tab-active')
    expect(route.attributes('aria-current')).toBeUndefined()
  })

  it('emits select when a local entry is pressed', async () => {
    const wrapper = mount(AppBarNav, {
      props: { items },
      global: linkGlobals,
    })
    await wrapper.find('button.nav-tab').trigger('click')
    expect(wrapper.emitted('select')).toEqual([[items[0]]])
  })
})

describe('AccountMenu', () => {
  it('renders the sign-in button when signed out and omits it without a URL', () => {
    const signedOut = mount(AccountMenu, {
      props: { signInUrl: '/sign-in', signInLabel: 'Log in' },
      global: linkGlobals,
    })
    const link = signedOut.find('a')
    expect(link.attributes('href')).toBe('/sign-in')
    expect(link.classes()).toEqual(expect.arrayContaining(['btn', 'btn-primary', 'btn-xs']))
    expect(link.text()).toBe('Log in')

    const bare = mount(AccountMenu, { global: linkGlobals })
    expect(bare.find('a').exists()).toBe(false)
    expect(bare.find('details').exists()).toBe(false)
  })

  it('opens the account dropdown, lists identity and rows, and emits signout', async () => {
    const wrapper = mount(AccountMenu, {
      props: {
        account: { name: 'Ada Lovelace', handle: 'ada' },
        items: [
          { key: 'profile', label: 'Profile', icon: Glyph, to: '/account' },
          { key: 'docs', label: 'Docs', to: 'https://example.com', external: true },
          { key: 'delete', label: 'Delete account', danger: true },
        ],
        signOutLabel: 'Sign out',
      },
      global: linkGlobals,
    })

    const trigger = wrapper.find('summary')
    expect(trigger.attributes('aria-label')).toBe('Ada Lovelace')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.menu-plate').exists()).toBe(false)

    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    const menu = wrapper.find('.menu-plate')
    expect(menu.exists()).toBe(true)
    expect(menu.text()).toContain('Ada Lovelace')
    expect(menu.text()).toContain('@ada')

    const profile = wrapper.find('a[href="/account"]')
    expect(profile.text()).toContain('Profile')
    const external = wrapper.find('a[href="https://example.com"]')
    expect(external.attributes('target')).toBe('_blank')
    expect(external.attributes('rel')).toBe('noopener noreferrer')
    expect(wrapper.find('.menu-row-danger').text()).toContain('Delete account')
    expect(wrapper.find('.menu-sep').exists()).toBe(true)

    const signOut = wrapper.findAll('button.menu-row').find((button) => button.text() === 'Sign out')
    expect(signOut).toBeDefined()
    await signOut!.trigger('click')
    expect(wrapper.emitted('signout')).toHaveLength(1)
    expect(wrapper.find('.menu-plate').exists()).toBe(false)

    await trigger.trigger('click')
    await wrapper.find('a[href="/account"]').trigger('click')
    expect(wrapper.find('.menu-plate').exists()).toBe(false)
  })

  it('uses the supplied avatar image with a mark fallback', async () => {
    const wrapper = mount(AccountMenu, {
      props: { account: { name: 'Ada Lovelace', handle: 'ada', avatar: '/ada.png' } },
      global: linkGlobals,
    })
    expect(wrapper.find('.account-avatar').attributes('src')).toBe('/ada.png')
    await wrapper.find('.account-avatar').trigger('error')
    expect(wrapper.find('.account-avatar').exists()).toBe(false)
    expect(wrapper.find('.account-trigger').text()).toBe('AL')
  })
})

describe('ThemeToggle', () => {
  it('describes the next theme, reflects dark state and emits the toggle', async () => {
    const wrapper = mount(ThemeToggle, { props: { modelValue: 'light' } })
    const button = wrapper.find('button')
    expect(button.classes()).toEqual(expect.arrayContaining(['btn', 'btn-ghost', 'btn-xs']))
    expect(button.attributes('aria-label')).toBe('Switch to dark theme')
    expect(button.attributes('aria-pressed')).toBe('false')
    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['dark']])

    await wrapper.setProps({ modelValue: 'dark' })
    expect(button.attributes('aria-label')).toBe('Switch to light theme')
    expect(button.attributes('aria-pressed')).toBe('true')
    await button.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['dark'], ['light']])
  })
})

describe('LocaleSwitch', () => {
  const locales = [
    { value: 'en', label: 'English' },
    { value: 'zh-CN', label: '中文' },
  ]

  it('renders a labelled native select and emits the chosen locale', async () => {
    const wrapper = mount(LocaleSwitch, { props: { locales, modelValue: 'en' } })
    const select = wrapper.find('select')
    expect(select.classes()).toEqual(expect.arrayContaining(['select', 'select-xs', 'control-select']))
    const label = wrapper.find('label')
    expect(label.classes()).toContain('sr-only')
    expect(label.attributes('for')).toBe(select.attributes('id'))
    expect(label.text()).toBe('Language')
    expect(select.findAll('option').map((option) => option.text())).toEqual(['English', '中文'])

    await select.setValue('zh-CN')
    expect(wrapper.emitted('update:modelValue')).toEqual([['zh-CN']])
  })
})

describe('PageFooter', () => {
  it('renders the copyright and the links slot on one quiet row', () => {
    const wrapper = mount(PageFooter, {
      props: { copyright: '© 2026 Solar Network' },
      slots: { links: '<a href="/terms">Terms</a><a href="/privacy">Privacy</a>' },
    })
    const footer = wrapper.find('footer')
    expect(footer.classes()).toEqual(
      expect.arrayContaining(['text-2xs', 'text-faint', 'border-t', 'border-line-soft', 'flex-wrap']),
    )
    expect(footer.text()).toContain('© 2026 Solar Network')
    expect(footer.findAll('a')).toHaveLength(2)
    expect(footer.find('.ms-auto').text()).toContain('Terms')
  })

  it('leaves the links slot out when there are no links', () => {
    const wrapper = mount(PageFooter, { props: { copyright: '© 2026 Solar Network' } })
    expect(wrapper.find('.ms-auto').exists()).toBe(false)
    expect(wrapper.text()).toBe('© 2026 Solar Network')
  })
})
