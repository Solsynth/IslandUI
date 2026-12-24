import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'

import AppShell from '../components/AppShell.vue'
import SideNav from '../components/SideNav.vue'
import type { SideNavItem } from '../types/shell'

const LinkStub = defineComponent({
  props: { to: { type: String, default: '' } },
  template: '<a :href="to"><slot /></a>',
})

const Glyph = defineComponent({
  template: '<svg aria-hidden="true" />',
})

const items: SideNavItem[] = [
  { key: 'drive', label: 'Drive', icon: Glyph, active: true },
  { key: 'shared', label: 'Shared', icon: Glyph, to: '/shared' },
  { key: 'recycle', label: 'Recycle', icon: Glyph, visible: false },
]

afterEach(() => {
  document.body.style.overflow = ''
})

describe('AppShell', () => {
  it('opens and closes the mobile drawer through v-model, backdrop and Escape', async () => {
    const Host = defineComponent({
      components: { AppShell },
      data: () => ({ open: false }),
      template: `
        <AppShell v-model:sidebar-open="open">
          <template #titlebar><button class="open-drawer" type="button" @click="open = true">Menu</button></template>
          <template #sidebar><nav class="drawer-content">Navigation</nav></template>
          <p>Page content</p>
        </AppShell>
      `,
    })

    const wrapper = mount(Host, {
      attachTo: document.body,
      global: { components: { RouterLink: LinkStub } },
    })

    const aside = wrapper.find('.app-shell-sidebar')
    expect(aside.attributes('role')).toBe('dialog')
    expect(aside.attributes('aria-modal')).toBe('true')
    expect(aside.attributes('aria-label')).toBe('Sidebar')
    expect(aside.classes()).not.toContain('is-open')
    expect(wrapper.find('.app-shell-backdrop').exists()).toBe(false)

    await wrapper.find('.open-drawer').trigger('click')
    expect(aside.classes()).toContain('is-open')
    expect(document.body.style.overflow).toBe('hidden')

    await wrapper.find('.app-shell-backdrop').trigger('click')
    expect(aside.classes()).not.toContain('is-open')
    expect(document.body.style.overflow).toBe('')

    await wrapper.find('.open-drawer').trigger('click')
    expect(aside.classes()).toContain('is-open')

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(aside.classes()).not.toContain('is-open')
    expect(document.body.style.overflow).toBe('')

    wrapper.unmount()
  })

  it('toggles the desktop collapsed class', async () => {
    const wrapper = mount(AppShell, {
      props: { collapsed: false },
      slots: {
        sidebar: '<nav class="rail">Navigation</nav>',
        default: '<p>Content</p>',
      },
    })

    expect(wrapper.classes()).not.toContain('is-collapsed')
    expect(wrapper.find('.app-shell-sidebar').classes()).not.toContain('is-collapsed')

    await wrapper.setProps({ collapsed: true })
    expect(wrapper.classes()).toContain('is-collapsed')
    expect(wrapper.find('.app-shell-sidebar').classes()).toContain('is-collapsed')

    wrapper.unmount()
  })

  it('locks and restores body scroll when opened and unmounted', async () => {
    document.body.style.overflow = 'auto'
    const wrapper = mount(AppShell, {
      props: { sidebarOpen: true },
      slots: { sidebar: '<nav>Navigation</nav>', default: '<p>Content</p>' },
    })

    expect(document.body.style.overflow).toBe('hidden')
    await wrapper.setProps({ sidebarOpen: false })
    expect(document.body.style.overflow).toBe('auto')

    await wrapper.setProps({ sidebarOpen: true })
    expect(document.body.style.overflow).toBe('hidden')
    wrapper.unmount()
    expect(document.body.style.overflow).toBe('auto')
  })

  it('renders the titlebar, sidebar footer and content slots', () => {
    const wrapper = mount(AppShell, {
      slots: {
        titlebar: '<div class="bar">Console</div>',
        sidebar: '<nav class="rail">Navigation</nav>',
        sidebarFooter: '<span class="rail-foot">2 pools</span>',
        default: '<p class="page">Page content</p>',
      },
    })

    expect(wrapper.find('.app-shell-titlebar .bar').text()).toBe('Console')
    expect(wrapper.find('.app-shell-sidebar .rail').text()).toBe('Navigation')
    expect(wrapper.find('.app-shell-sidebar-footer .rail-foot').text()).toBe('2 pools')
    expect(wrapper.find('.app-shell-content .page').text()).toBe('Page content')
  })
})

describe('SideNav', () => {
  it('renders items with active state and omits hidden rows', () => {
    const wrapper = mount(SideNav, {
      props: { items },
      global: { components: { RouterLink: LinkStub } },
    })

    const rows = wrapper.findAll('.side-nav-item')
    expect(rows).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Recycle')

    const active = rows[0]!
    expect(active.element.tagName).toBe('BUTTON')
    expect(active.classes()).toContain('is-active')
    expect(active.attributes('aria-current')).toBe('page')
    expect(active.find('.side-nav-icon').exists()).toBe(true)
    expect(active.find('.side-nav-label').text()).toBe('Drive')

    const link = rows[1]!
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/shared')
    expect(link.attributes('aria-current')).toBeUndefined()

    const currentLink = mount(SideNav, {
      props: {
        items: [{ key: 'shared', label: 'Shared', to: '/shared', active: true }],
      },
      global: { components: { RouterLink: LinkStub } },
    })
    const anchor = currentLink.find('a')
    expect(anchor.attributes('aria-current')).toBe('page')
    expect(anchor.classes()).toContain('is-active')
  })

  it('emits select and renders its footer slot', async () => {
    const wrapper = mount(SideNav, {
      props: { items },
      slots: { footer: '<button class="nav-foot">Marketplace</button>' },
      global: { components: { RouterLink: LinkStub } },
    })

    await wrapper.findAll('.side-nav-item')[0]!.trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ key: 'drive' })
    expect(wrapper.find('.side-nav-footer .nav-foot').text()).toBe('Marketplace')
  })

  it('hides labels when the enclosing AppShell is collapsed', async () => {
    const wrapper = mount(AppShell, {
      props: { collapsed: true },
      slots: {
        sidebar: () =>
          h(SideNav, {
            items: [{ key: 'drive', label: 'Drive', icon: Glyph, active: true }],
          }),
        default: '<p>Content</p>',
      },
      global: { components: { RouterLink: LinkStub } },
    })

    const nav = wrapper.find('.side-nav')
    expect(nav.classes()).toContain('is-collapsed')
    const row = wrapper.find('.side-nav-item')
    expect(row.attributes('aria-label')).toBe('Drive')
    expect(row.attributes('title')).toBe('Drive')
    expect((wrapper.find('.side-nav-label').element as HTMLElement).style.display).toBe('none')

    await wrapper.setProps({ collapsed: false })
    expect(wrapper.find('.side-nav').classes()).not.toContain('is-collapsed')
    expect((wrapper.find('.side-nav-label').element as HTMLElement).style.display).toBe('')
    expect(wrapper.find('.side-nav-item').attributes('aria-label')).toBeUndefined()
  })
})
