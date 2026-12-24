import { mount } from '@vue/test-utils'
import { defineComponent, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import AttachmentGrid from '../components/AttachmentGrid.vue'
import AttachmentItem from '../components/AttachmentItem.vue'
import FileImage from '../components/FileImage.vue'
import Lightbox from '../components/Lightbox.vue'
import MediaThumb from '../components/MediaThumb.vue'
import { configureIsland } from '../lib/config'
import {
  getAspectRatio,
  getBlurhash,
  getFileKind,
  getFileUrl,
  resolveFileUrl,
} from '../lib/files'
import { useLightbox } from '../lib/lightbox'
import type { FileAttachment } from '../types/media'

const DRIVE = 'https://drive.example'

const UnLazyStub = defineComponent({
  name: 'UnLazyImage',
  props: {
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
    blurhash: { type: String, default: undefined },
    placeholderRatio: { type: Number, default: undefined },
    loading: { type: String, default: 'lazy' },
  },
  emits: ['imageLoad', 'imageError'],
  template: '<img class="unlazy-stub" :src="src" :alt="alt" :data-blurhash="blurhash" />',
})

function attachment(
  overrides: Partial<FileAttachment> & Pick<FileAttachment, 'id'>,
): FileAttachment {
  return {
    name: `${overrides.id}.png`,
    mimeType: 'image/png',
    fileMeta: {},
    ...overrides,
  }
}

beforeEach(() => {
  configureIsland({ driveBaseUrl: DRIVE })
  const lightbox = useLightbox()
  lightbox.open([])
  lightbox.close()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('files helpers', () => {
  it('builds drive read URLs against the configured base, with thumbnails', () => {
    expect(getFileUrl('abc')).toBe(`${DRIVE}/drive/files/abc`)
    expect(getFileUrl('abc', 'thumbnail')).toBe(`${DRIVE}/drive/files/abc?thumbnail=true`)
    expect(getFileUrl('')).toBe('')
  })

  it('resolves absolute urls first and otherwise derives from the file id', () => {
    const absolute = attachment({ id: 'f1', url: 'https://cdn.example/pic.png' })
    expect(resolveFileUrl(absolute)).toBe('https://cdn.example/pic.png')
    // An absolute URL wins even when a variant is requested.
    expect(resolveFileUrl(absolute, 'thumbnail')).toBe('https://cdn.example/pic.png')

    // The API sends root-relative paths; they are not absolute, so the drive
    // origin (not the app host) is used and the id supplies the URL.
    const relative = attachment({ id: 'f2', url: '/drive/files/f2' })
    expect(resolveFileUrl(relative)).toBe(`${DRIVE}/drive/files/f2`)
    expect(resolveFileUrl(relative, 'thumbnail')).toBe(`${DRIVE}/drive/files/f2?thumbnail=true`)

    expect(resolveFileUrl(attachment({ id: 'f3', url: null }))).toBe(`${DRIVE}/drive/files/f3`)
    expect(resolveFileUrl(null)).toBe('')
  })

  it('classifies files MIME-first with an extension fallback', () => {
    expect(getFileKind('image/png')).toBe('image')
    expect(getFileKind('image/svg+xml')).toBe('image')
    expect(getFileKind('video/mp4')).toBe('video')
    expect(getFileKind('audio/mpeg')).toBe('audio')
    expect(getFileKind('application/pdf', 'photo.png')).toBe('file')

    expect(getFileKind('', 'photo.JPG')).toBe('image')
    expect(getFileKind('application/octet-stream', 'clip.webm')).toBe('video')
    expect(getFileKind('application/octet-stream', 'song.flac')).toBe('audio')
    expect(getFileKind(null, 'notes.txt')).toBe('file')
    expect(getFileKind('', 'no-extension')).toBe('file')
  })

  it('reads blurhash from the top level or fileMeta', () => {
    expect(getBlurhash({ blurhash: 'top', fileMeta: { blurhash: 'meta' } })).toBe('top')
    expect(getBlurhash({ fileMeta: { blurhash: 'meta' } })).toBe('meta')
    expect(getBlurhash({ fileMeta: {} })).toBeUndefined()
    expect(getBlurhash(null)).toBeUndefined()
  })

  it('reads the aspect ratio from dimensions or ratio metadata, with a 4:3 fallback', () => {
    expect(getAspectRatio({ fileMeta: { width: 1600, height: 900 } })).toBeCloseTo(16 / 9)
    expect(getAspectRatio({ fileMeta: { width: 800, height: 800, ratio: 2 } })).toBe(1)
    expect(getAspectRatio({ fileMeta: { ratio: 1.5 } })).toBe(1.5)
    expect(getAspectRatio({ fileMeta: { ratio: '0.75' } })).toBe(0.75)
    expect(getAspectRatio({ fileMeta: { width: 1200 } })).toBeCloseTo(4 / 3)
    expect(getAspectRatio({ fileMeta: { ratio: 0 } })).toBeCloseTo(4 / 3)
    expect(getAspectRatio(attachment({ id: 'x' }))).toBeCloseTo(4 / 3)
  })
})

describe('useLightbox', () => {
  const items = [attachment({ id: 'a' }), attachment({ id: 'b' }), attachment({ id: 'c' })]

  it('opens on a clamped index and closes', () => {
    const lightbox = useLightbox()
    lightbox.open(items, 99)
    expect(lightbox.state.isOpen).toBe(true)
    expect(lightbox.state.attachments).toHaveLength(3)
    expect(lightbox.state.currentIndex).toBe(2)

    lightbox.open(items, -4)
    expect(lightbox.state.currentIndex).toBe(0)

    lightbox.close()
    expect(lightbox.state.isOpen).toBe(false)
  })

  it('steps within bounds and ignores out-of-range indexes', () => {
    const lightbox = useLightbox()
    lightbox.open(items, 0)
    lightbox.setCurrentIndex(2)
    expect(lightbox.state.currentIndex).toBe(2)
    lightbox.setCurrentIndex(-1)
    lightbox.setCurrentIndex(3)
    expect(lightbox.state.currentIndex).toBe(2)
  })
})

describe('MediaThumb', () => {
  it('crops the id-addressed file and falls back to its slot on error', async () => {
    const file = attachment({ id: 'mark-1', url: 'https://stale.example/old.png' })
    const wrapper = mount(MediaThumb, {
      props: { file, alt: 'Solar Drive' },
      slots: { default: '<span class="fallback">SD</span>' },
    })
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe(`${DRIVE}/drive/files/mark-1`)
    expect(img.attributes('alt')).toBe('Solar Drive')
    expect(img.classes()).toContain('object-cover')
    expect(wrapper.find('.fallback').exists()).toBe(false)

    await img.trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('.fallback').text()).toBe('SD')

    // A new reference retries instead of inheriting the failure.
    await wrapper.setProps({ file: attachment({ id: 'mark-2' }) })
    expect(wrapper.find('img').attributes('src')).toBe(`${DRIVE}/drive/files/mark-2`)
  })

  it('renders the fallback when there is no file', () => {
    const wrapper = mount(MediaThumb, {
      props: { file: null },
      slots: { default: '<span class="fallback">none</span>' },
    })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('.fallback').exists()).toBe(true)
  })
})

describe('FileImage', () => {
  function mountFileImage(props: Record<string, unknown>) {
    return mount(FileImage, {
      props,
      global: { stubs: { UnLazyImage: UnLazyStub } },
    })
  }

  it('prefers src, then an absolute file url, then an id-derived thumbnail', () => {
    expect(
      mountFileImage({
        src: 'https://cdn.example/direct.png',
        file: attachment({ id: 'f1', url: 'https://cdn.example/file.png' }),
      })
        .find('img')
        .attributes('src'),
    ).toBe('https://cdn.example/direct.png')

    expect(
      mountFileImage({
        file: attachment({ id: 'f2', url: 'https://cdn.example/file.png', hasThumbnail: true }),
      })
        .find('img')
        .attributes('src'),
    ).toBe('https://cdn.example/file.png')

    expect(
      mountFileImage({
        file: attachment({ id: 'f3', hasThumbnail: true, fileMeta: { blurhash: 'LEHV6n' } }),
      })
        .find('img')
        .attributes('src'),
    ).toBe(`${DRIVE}/drive/files/f3?thumbnail=true`)
  })

  it('shows a skeleton until the image loads and passes blurhash down', async () => {
    const wrapper = mountFileImage({
      file: attachment({ id: 'f4', fileMeta: { blurhash: 'LEHV6n', width: 800, height: 400 } }),
    })
    expect(wrapper.find('.file-image-skeleton').exists()).toBe(true)
    expect(wrapper.find('img').attributes('data-blurhash')).toBe('LEHV6n')

    await wrapper.findComponent(UnLazyStub).vm.$emit('imageLoad')
    expect(wrapper.find('.file-image-skeleton').exists()).toBe(false)
    expect(wrapper.classes()).toContain('is-loaded')
  })
})

describe('AttachmentItem', () => {
  it('opens media in the lightbox and downloads generic files in a new tab', async () => {
    const lightbox = useLightbox()
    const image = attachment({ id: 'img-1' })
    const imageItem = mount(AttachmentItem, {
      props: { attachment: image },
      global: { stubs: { FileImage: { template: '<div />' } } },
    })
    await imageItem.trigger('click')
    expect(lightbox.state.isOpen).toBe(true)
    expect(lightbox.state.attachments).toEqual([image])

    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const doc = attachment({ id: 'doc-1', name: 'spec.pdf', mimeType: 'application/pdf' })
    const fileItem = mount(AttachmentItem, { props: { attachment: doc } })
    await fileItem.trigger('click')
    expect(open).toHaveBeenCalledWith(
      `${DRIVE}/drive/files/doc-1`,
      '_blank',
      'noopener,noreferrer',
    )
  })

  it('lets a parent own the click when clickable is false', async () => {
    const lightbox = useLightbox()
    const wrapper = mount(AttachmentItem, {
      props: { attachment: attachment({ id: 'img-2' }), clickable: false },
      global: { stubs: { FileImage: { template: '<div />' } } },
    })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
    expect(lightbox.state.isOpen).toBe(false)
  })

  it('draws icon cards for audio and generic files and a play overlay for video', () => {
    const audio = mount(AttachmentItem, {
      props: { attachment: attachment({ id: 'a', name: 'voice.mp3', mimeType: 'audio/mpeg' }) },
    })
    expect(audio.text()).toContain('voice.mp3')

    const doc = mount(AttachmentItem, {
      props: { attachment: attachment({ id: 'd', name: 'spec.pdf', mimeType: 'application/pdf' }) },
    })
    expect(doc.text()).toContain('spec.pdf')

    const video = mount(AttachmentItem, {
      props: { attachment: attachment({ id: 'v', name: 'clip.mp4', mimeType: 'video/mp4' }) },
    })
    expect(video.find('video').attributes('preload')).toBe('metadata')
    expect(video.find('.attachment-play').exists()).toBe(true)
  })
})

describe('AttachmentGrid', () => {
  const stubs = { FileImage: { template: '<div class="file-image-stub" />' } }

  it('draws a single attachment at its own ratio and opens it on click', async () => {
    const lightbox = useLightbox()
    const only = attachment({ id: 'single', fileMeta: { width: 1600, height: 900 } })
    const wrapper = mount(AttachmentGrid, {
      props: { attachments: [only], maxHeight: 320 },
      global: { stubs },
    })

    expect(wrapper.find('.single-attachment').exists()).toBe(true)
    expect(wrapper.find('.multi-attachment').exists()).toBe(false)
    const box = wrapper.find('.single-attachment > div')
    expect(box.attributes('style')).toContain('aspect-ratio: 1.77')
    expect(box.attributes('style')).toContain('max-height: 320px')

    await box.trigger('click')
    expect(lightbox.state.isOpen).toBe(true)
    expect(lightbox.state.attachments).toEqual([only])
    expect(lightbox.state.currentIndex).toBe(0)
  })

  it('clamps the flush single ratio and adds a blurred backdrop copy', async () => {
    const wide = attachment({ id: 'wide', fileMeta: { ratio: 40 } })
    const wrapper = mount(AttachmentGrid, {
      props: { attachments: [wide], flush: true },
      global: { stubs },
    })
    const box = wrapper.find('.single-attachment > div')
    expect(box.attributes('style')).toContain('aspect-ratio: 10')
    expect(box.attributes('style')).toContain('max-height: 300px')
    expect(wrapper.find('.single-attachment .absolute.inset-0 .file-image-stub').exists()).toBe(
      true,
    )
    expect(wrapper.find('.attachment-item-contain').exists()).toBe(true)

    const tall = mount(AttachmentGrid, {
      props: { attachments: [attachment({ id: 'tall', fileMeta: { ratio: 0.01 } })], flush: true },
      global: { stubs },
    })
    expect(tall.find('.single-attachment > div').attributes('style')).toContain('aspect-ratio: 0.1')
    expect(tall.find('.single-attachment > div').attributes('style')).toContain(
      'max-height: 380px',
    )
  })

  it('renders a strip with n/total counters and show-more past maxVisible', async () => {
    const items = Array.from({ length: 5 }, (_, index) => attachment({ id: `item-${index + 1}` }))
    const wrapper = mount(AttachmentGrid, {
      props: { attachments: items, maxVisible: 3 },
      global: { stubs },
    })

    expect(wrapper.find('.single-attachment').exists()).toBe(false)
    expect(wrapper.findAll('.attachment-counter').map((node) => node.text())).toEqual([
      '1/5',
      '2/5',
      '3/5',
    ])
    const more = wrapper.find('.attachment-collection > button')
    expect(more.text()).toContain('Show 2 more')

    await more.trigger('click')
    expect(wrapper.findAll('.attachment-counter').map((node) => node.text())).toEqual([
      '1/5',
      '2/5',
      '3/5',
      '4/5',
      '5/5',
    ])
    const less = wrapper.find('.attachment-collection > button')
    expect(less.text()).toContain('Show less')

    await less.trigger('click')
    expect(wrapper.findAll('.attachment-counter')).toHaveLength(3)
  })

  it('opens the lightbox with the media-only list and the clicked media index', async () => {
    const lightbox = useLightbox()
    const items = [
      attachment({ id: 'photo', fileMeta: { width: 800, height: 600 } }),
      attachment({ id: 'paper', name: 'paper.pdf', mimeType: 'application/pdf' }),
      attachment({ id: 'movie', name: 'movie.mp4', mimeType: 'video/mp4' }),
    ]
    const parentClick = vi.fn()
    const wrapper = mount(
      {
        components: { AttachmentGrid },
        setup: () => ({ items }),
        template: '<div @click="parentClick"><AttachmentGrid :attachments="items" /></div>',
        methods: { parentClick },
      },
      { global: { stubs } },
    )

    const tiles = wrapper.findAll('.multi-attachment .snap-start')
    expect(tiles).toHaveLength(3)

    // The PDF has no media viewer; it must not open the lightbox.
    await tiles[1]!.trigger('click')
    expect(lightbox.state.isOpen).toBe(false)
    expect(parentClick).not.toHaveBeenCalled()

    // The video is the second media item because the PDF is filtered out.
    await tiles[2]!.trigger('click')
    expect(lightbox.state.isOpen).toBe(true)
    expect(lightbox.state.attachments.map((item) => item.id)).toEqual(['photo', 'movie'])
    expect(lightbox.state.currentIndex).toBe(1)
    expect(parentClick).not.toHaveBeenCalled()
  })

  it('renders nothing without attachments', () => {
    const wrapper = mount(AttachmentGrid, { props: { attachments: [] }, global: { stubs } })
    expect(wrapper.find('.attachment-collection').exists()).toBe(false)
  })
})

describe('Lightbox', () => {
  it('mounts an open dialog, steps with the keyboard and offers a failed-load link', async () => {
    const lightbox = useLightbox()
    const items = [
      attachment({ id: 'one', url: 'https://cdn.example/one.png', name: 'one.png' }),
      attachment({ id: 'two', url: 'https://cdn.example/two.png', name: 'two.png' }),
    ]
    lightbox.open(items, 0)

    const wrapper = mount(Lightbox)
    await nextTick()
    await nextTick()

    const dialog = wrapper.find('dialog')
    expect(dialog.exists()).toBe(true)
    expect(dialog.attributes('open')).toBeDefined()
    expect(wrapper.find('.lightbox-count').text()).toBe('1 / 2')
    const image = wrapper.find('img.lightbox-image')
    expect(image.attributes('src')).toBe('https://cdn.example/one.png')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await nextTick()
    expect(lightbox.state.currentIndex).toBe(1)
    expect(wrapper.find('.lightbox-count').text()).toBe('2 / 2')

    await wrapper.find('img.lightbox-image').trigger('error')
    expect(wrapper.find('.lightbox-failed').exists()).toBe(true)
    expect(wrapper.find('.lightbox-failed a').attributes('href')).toBe(
      'https://cdn.example/two.png',
    )

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(lightbox.state.isOpen).toBe(false)
    expect(wrapper.find('dialog').exists()).toBe(false)
    wrapper.unmount()
  })

  it('toggles zoom and marks a loaded image', async () => {
    const lightbox = useLightbox()
    lightbox.open([attachment({ id: 'z', url: 'https://cdn.example/z.png' })], 0)
    const wrapper = mount(Lightbox)
    await nextTick()
    await nextTick()

    const image = wrapper.find('img.lightbox-image')
    await image.trigger('load')
    expect(image.classes()).toContain('is-loaded')
    expect(wrapper.find('.lightbox-spinner').exists()).toBe(false)

    await image.trigger('click')
    expect(image.classes()).toContain('is-zoomed')
    await wrapper.find('.lightbox-actions button').trigger('click')
    expect(image.classes()).not.toContain('is-zoomed')

    lightbox.close()
    await nextTick()
    wrapper.unmount()
  })
})
