import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent } from 'vue'

import MarkdownContent from '../components/MarkdownContent.vue'
import { configureIsland } from '../lib/config'
import { renderMarkdown, renderMarkdownSegments } from '../lib/markdown'
import { splitPostEmbeds } from '../lib/markdown/plugins/postEmbed'

const DEFAULT_BASE = 'https://api.solian.app'

function dom(html: string): HTMLDivElement {
  const root = document.createElement('div')
  root.innerHTML = html
  return root
}

beforeEach(() => {
  configureIsland({ driveBaseUrl: DEFAULT_BASE, stickerBaseUrl: DEFAULT_BASE })
})

afterEach(() => {
  vi.unstubAllGlobals()
  configureIsland({ driveBaseUrl: DEFAULT_BASE, stickerBaseUrl: DEFAULT_BASE })
})

describe('renderMarkdown', () => {
  it('renders paragraphs, strong text and linkified URLs', () => {
    const html = renderMarkdown('First **strong** paragraph\n\nhttps://solian.app')
    const root = dom(html)
    const paragraphs = root.querySelectorAll('p')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]?.querySelector('strong')?.textContent).toBe('strong')
    const link = paragraphs[1]?.querySelector('a')
    expect(link?.getAttribute('href')).toBe('https://solian.app')
    expect(link?.textContent).toBe('https://solian.app')
  })

  it('escapes raw HTML because html is disabled', () => {
    const html = renderMarkdown('<b>bold</b> <script>alert(1)</script>')
    const root = dom(html)
    expect(root.querySelector('b')).toBeNull()
    expect(root.querySelector('script')).toBeNull()
    expect(html).toContain('&lt;b&gt;bold&lt;/b&gt;')
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
  })

  it('turns @u/name mentions into account chips', () => {
    const root = dom(renderMarkdown('Ping @u/name about this.'))
    const chip = root.querySelector('a.mention-chip')
    expect(chip).not.toBeNull()
    expect(chip?.getAttribute('href')).toBe('/accounts/name')
    expect(chip?.textContent).toBe('@u/name')
  })

  it('renders ==highlight== as a mark', () => {
    const root = dom(renderMarkdown('This is ==important==.'))
    const mark = root.querySelector('mark.highlight')
    expect(mark).not.toBeNull()
    expect(mark?.textContent).toBe('important')
  })

  it('renders =!spoiler!= as a revealable button and toggles it on click', () => {
    const root = dom(renderMarkdown('Try =!secret!='))
    const spoiler = root.querySelector<HTMLElement>('.spoiler')
    expect(spoiler).not.toBeNull()
    expect(spoiler?.getAttribute('role')).toBe('button')
    expect(spoiler?.getAttribute('tabindex')).toBe('0')
    expect(spoiler?.getAttribute('aria-expanded')).toBe('false')
    expect(spoiler?.textContent).toBe('secret')

    document.body.append(root)
    spoiler?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    expect(spoiler?.classList.contains('revealed')).toBe(true)
    expect(spoiler?.getAttribute('aria-expanded')).toBe('true')
    root.remove()
  })

  it('rewrites solian:// links to internal paths and keeps the original href', () => {
    const root = dom(renderMarkdown('[Open folder](solian://drive/folders/abc)'))
    const link = root.querySelector('a')
    expect(link?.getAttribute('href')).toBe('/drive/folders/abc')
    expect(link?.getAttribute('data-internal')).toBe('true')
    expect(link?.getAttribute('data-solian-href')).toBe('solian://drive/folders/abc')
  })

  it('rewrites solian://files images through the configured drive base URL', () => {
    configureIsland({ driveBaseUrl: 'https://drive.test' })
    const root = dom(renderMarkdown('![Diagram](solian://files/file-42)'))
    const image = root.querySelector('img')
    expect(image?.getAttribute('src')).toBe('https://drive.test/drive/files/file-42')
    expect(image?.getAttribute('data-file-id')).toBe('file-42')
    expect(image?.classList.contains('cloud-file-image')).toBe(true)
  })

  it('expands sticker placeholders through the configured sticker base URL', async () => {
    configureIsland({ stickerBaseUrl: 'https://stickers.test' })
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => [],
    }))
    vi.stubGlobal('fetch', fetchMock)

    const root = dom(renderMarkdown('Hello :wave+hello:'))
    const image = root.querySelector<HTMLImageElement>('img.sticker-img')
    expect(image).not.toBeNull()
    expect(image?.getAttribute('src')).toBe(
      'https://stickers.test/sphere/stickers/lookup/wave%2Bhello/open',
    )
    expect(image?.getAttribute('alt')).toBe(':wave+hello:')
    expect(image?.getAttribute('data-symbol')).toBe('wave+hello')

    // Let the batched metadata lookup settle against the stub before cleanup.
    await new Promise((resolve) => setTimeout(resolve, 10))
    expect(fetchMock).toHaveBeenCalledWith(
      'https://stickers.test/sphere/stickers/lookup/batch',
      expect.objectContaining({ method: 'POST' }),
    )
  })
})

describe('splitPostEmbeds', () => {
  it('splits rendered HTML around post embed markers', () => {
    const segments = splitPostEmbeds(
      '<p>Before</p>\n<div class="post-embed" data-post-id="post-1"></div>\n<p>After</p>',
    )
    expect(segments.map((segment) => segment.type)).toEqual(['html', 'post', 'html'])
    expect(segments[1]).toEqual({ type: 'post', id: 'post-1' })
    expect(segments[0]).toEqual({ type: 'html', html: '<p>Before</p>\n' })
    expect(segments[2]).toEqual({ type: 'html', html: '\n<p>After</p>' })
  })

  it('turns a standalone post URL into a post segment in embedded mode', () => {
    const segments = renderMarkdownSegments('Lead\n\nhttps://solian.app/posts/post-9')
    expect(segments.map((segment) => segment.type)).toEqual(['html', 'post'])
    expect(segments[1]).toEqual({ type: 'post', id: 'post-9' })
  })
})

describe('MarkdownContent', () => {
  it('renders HTML segments inside a contents wrapper', () => {
    const wrapper = mount(MarkdownContent, {
      props: { content: 'Hello **team**\n\n- one\n- two' },
    })
    const contents = wrapper.find('.contents')
    expect(contents.exists()).toBe(true)
    expect(contents.find('strong').text()).toBe('team')
    expect(contents.findAll('li')).toHaveLength(2)
  })

  it('renders the post URL as a fallback link when no postEmbed is given', () => {
    const wrapper = mount(MarkdownContent, {
      props: { content: 'Lead\n\nhttps://solian.app/posts/post-9', embedPosts: true },
    })
    expect(wrapper.find('.contents').text()).toContain('Lead')
    expect(wrapper.find('.post-embed').exists()).toBe(false)
    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('https://solian.app/posts/post-9')
    expect(link.text()).toBe('https://solian.app/posts/post-9')
  })

  it('mounts the supplied postEmbed component with the post id', () => {
    const PostStub = defineComponent({
      props: { postId: { type: String, required: true } },
      template: '<article class="post-stub">{{ postId }}</article>',
    })
    const wrapper = mount(MarkdownContent, {
      props: {
        content: 'https://solian.app/posts/post-7',
        embedPosts: true,
        postEmbed: PostStub,
      },
    })
    expect(wrapper.find('.post-stub').text()).toBe('post-7')
    expect(wrapper.find('a').exists()).toBe(false)
  })
})
