<script setup lang="ts">
import { ConsolePanel } from '../../src'
import AttachmentGrid from '../../src/components/AttachmentGrid.vue'
import AttachmentItem from '../../src/components/AttachmentItem.vue'
import FileImage from '../../src/components/FileImage.vue'
import Lightbox from '../../src/components/Lightbox.vue'
import MediaThumb from '../../src/components/MediaThumb.vue'
import type { FileAttachment } from '../../src/types/media'
import SpecEntry from '../components/SpecEntry.vue'

/** One full-bleed landscape picture: the single-attachment branch. */
const feature: FileAttachment = {
  id: 'demo-feature',
  name: 'aurora-ridge.jpg',
  url: 'data:image/png;base64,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',
  mimeType: 'image/jpeg',
  fileMeta: {
    width: 1600,
    height: 900,
    ratio: 1600 / 900,
    blurhash: 'LEHV6nWB2yk8pyo0adR*.7kCMdnj',
  },
}

/** Five pictures with mixed orientations for the snap strip. */
const gallery: FileAttachment[] = [
  {
    id: 'demo-gallery-1',
    name: 'harbour-at-dawn.jpg',
    url: 'data:image/png;base64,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',
    mimeType: 'image/jpeg',
    fileMeta: { width: 800, height: 600 },
  },
  {
    id: 'demo-gallery-2',
    name: 'signal-tower.jpg',
    url: 'data:image/png;base64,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',
    mimeType: 'image/jpeg',
    fileMeta: { width: 600, height: 900 },
  },
  {
    id: 'demo-gallery-3',
    name: 'night-ferry.jpg',
    url: 'data:image/png;base64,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',
    mimeType: 'image/jpeg',
    fileMeta: { width: 1200, height: 800 },
  },
  {
    id: 'demo-gallery-4',
    name: 'survey-map.jpg',
    url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAADwCAIAAACxN37FAAAFcElEQVR42u3dMW4VMRCA4ZyFmkshSk7FCehpaTkCFVVqitdCGiIU5YVdrz0ejz/J1L/i+bS8bPx2H37+eLSsMuvh6d/t1y1+6eqOWEDrAm2jdYE2YF2gdXWB1gXaRusCbaN1gTZgXaB1dYHWBdpG6wJto3WBNmBdoHV1gdYF2kbrAm2jdYHW1c0L+vP3x4PLgHXXuEIfN23AukAbsC7QYAENtC7QQOsCbcC6QBuwbtwfVk7djTZgXaANWBdosIAGWhdooHWBNmBdoA1YF2iwgAZaF2igdYE2YF2gDVj3Bei+69T5JMvK/p5CV2hdHzkMWBdoA9YFGiyggdYFGmhdoA1YF2gD1gVaF2igdYEGWhdoA9YF2oB1gdYFGmhdoIHWBdqAdYE2YKCB1gUaaN0NQHuCvy7QBqwLtAHrAg0W0EDrAg20LtAGrJsL9Kk70AasC7QB6wINFtBA6wINtC7QBqybE/TZQ3YGrAu0AesCDRbQQOsCDbRuFdANX7syYN1RoL2b0PKeQldoXR85gNYF2oB1Q0G3PYjDgHWBNmBdoMECGmjdTUE3P8nOgHWBNmBdoHWBBloXaKB1Fwd95dnmBqwLtAHrAq0LNNC6QAOtuzLoi2+7MmBdoA1YNwHoj5++PC0D1i0F+nkZsG4p0C9kG7DufNDXNc+SDRbQHX4jPMI6RjZYQPe8xTFdNlhA979nd1C2AesuA/q5GywbLKDHgg6+ZoMFdH/Nb//AQ2WDBXQ06KG/PoIF9BzQg2SDBfRk0H1lgwV0FtBdPmSDBXQ60FdkgwV0XtANssECur/mcT9wtrNQQAMdxNopP6CXAZ1QNtBAl5INdBzorV5JeFC2F/7t8p7CRa/QTvn5yFEctFN+QNcEPU7212+/7y2ggQ7a6F6/Pr6hOdI00LuDvi77v5QjWQMN9FXZQAO9xkYfYX1Kc4BpoIFul/2G2nfvP0wxDTTQ7bLvUf53AQ30Aht9D/QLzfdMAw10xo0GGujKoF/V/KppoIF2hQYa6Kygx51fBRronqAP3uVwyg/oZUAfuQ/tlB/QSTe64S+FnuUHdOqNbvu7t2f5AV0K9CDZQAMdxDrmi71ATwAdeWoncqN7/VxXZAMdDTr4dGXJU36e5ZcC9JRDwyVP+XmWH9AVBpzwiWf7gp71zY6SVyzP8psMeuI3O2r/F+xZfolAx3yzY5PPlNs+yy8L6LBjlrv9kjRL9l5P8Ac6vrvJs/xSgI78ZodnzNV+lp8r9HagYz6KAA30nG6xU35ZQLvLMb1b45RfItDuQyfpLn3Kb9p7Cv2lMH93xVN+D23h66ad5XDKD2ignfJLDNp5aKf8CoIu/I2VHU75Hfk2ezTohrX62wqtLuvsExoyvqdwxBXalXK57sUHj6T7yHHdNFg7gx5nGmjdsZqDL9JA63bTfOr5fUCDlRf08XM4QIOVHfT0h7r3AX3RNFhAAw1WOtAZ3iMDtK4rNNC6QAPtLsdKoK+YBmu3+9BAg1XnL4XZj48C7SxHQs1A6wLdyTRYBbqpKAOtO9b0Sl/BAlo3ZxdoXaCB1i0Mus20AesCbcC6QIMFNNC6QAOtWwV0g2kD1gXagHWBBgtooHWBBlq3EOizpg1YF2gD1gUaLKCB1gUaaF2gDVg3LehTpg1YF2gD1gUarN1Ad1zeX2jNXa7Quj5yAK0LNNC664G+9XhrsgHrAm3AukDrAg20LtBA6wJtwLpAGzDQQOsCDbQu0EDrAm3AukAbMNBA6wINtC7QQOsCbcC6QBsw0DZaF2gbrQu0ri7QurpA6wJto3WBttG6QOvqAq2rC7Qu0DZaF2gbrQu0ri7QurpA6wJto3WBttG6QOvqAq2r+3f9AbPhGhZMcLGbAAAAAElFTkSuQmCC',
    mimeType: 'image/jpeg',
    fileMeta: { width: 800, height: 800 },
  },
  {
    id: 'demo-gallery-5',
    name: 'ridge-line.jpg',
    url: 'data:image/png;base64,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',
    mimeType: 'image/jpeg',
    fileMeta: { width: 1600, height: 900 },
  },
]

/** A reference with no bytes: demonstrates the fallback slots without a request. */
const missing: FileAttachment = {
  id: '',
  name: 'missing-cover.jpg',
  url: null,
  mimeType: 'image/jpeg',
  fileMeta: {},
}

const propRows = [
  ['AttachmentGrid', 'attachments', 'FileAttachment[]', 'required', 'Files in display order.'],
  ['AttachmentGrid', 'maxHeight', 'number', '500', 'Height cap for the non-flush single box.'],
  ['AttachmentGrid', 'maxVisible', 'number', '6', 'Strip tiles before the show-more control.'],
  ['AttachmentGrid', 'flush', 'boolean', 'false', 'Full-bleed single; breaks out of card padding.'],
  ['AttachmentItem', 'attachment', 'FileAttachment', 'required', 'The file to draw.'],
  ['AttachmentItem', 'clickable', 'boolean', 'true', 'Handle click or leave it to the parent.'],
  ['AttachmentItem', 'flush', 'boolean', 'false', 'Drop corner rounding.'],
  ['AttachmentItem', 'fit', "'cover' | 'contain'", "'cover'", 'How image and video fill the box.'],
  ['AttachmentItem', 'transparent', 'boolean', 'false', 'Leave the surface clear for a backdrop.'],
  ['FileImage', 'file', 'FileAttachment | null', 'null', 'Id or URL addressing the picture.'],
  ['FileImage', 'src', 'string', "''", 'Direct URL; takes precedence over file.'],
  ['FileImage', 'alt', 'string', "''", 'Alternative text.'],
  ['FileImage', 'loading', "'lazy' | 'eager'", "'lazy'", 'Loading strategy for the bytes.'],
  ['MediaThumb', 'file', 'FileAttachment | null', 'null', 'Cropped by object-fit; default slot on failure.'],
  ['MediaThumb', 'alt', 'string', "''", 'Alternative text.'],
  ['useLightbox', 'open(attachments, index)', 'function', 'index 0', 'Replace the media list and open.'],
  ['useLightbox', 'close()', 'function', '—', 'Hide the viewer.'],
  ['useLightbox', 'setCurrentIndex(index)', 'function', '—', 'Step within the current list.'],
] as const
</script>

<template>
  <!-- 16 Media -->
  <section id="media" class="cat-section" data-nav>
    <header class="cat-section-head">
      <span class="cat-section-num">16</span>
      <div>
        <h2>Media</h2>
        <p class="cat-section-lede">
          One picture component, one cropped thumbnail, and one attachment collection that hands
          every media click to a shared full-viewport lightbox. The file id is the durable half of
          every reference; the viewer and the feed agree on which item is open.
        </p>
      </div>
    </header>

    <SpecEntry
      mark="16.1"
      title="AttachmentGrid"
      note="One file is a box at its own ratio; flush clamps the ratio to [0.1, 10] and fills the bands with a blurred copy. Several files become a snap strip with n/total counters. Click any picture to open the live lightbox."
    >
      <div class="cat-stage cat-stack">
        <div class="well overflow-hidden p-4">
          <p class="cat-label">single · flush</p>
          <AttachmentGrid :attachments="[feature]" flush />
        </div>
        <div>
          <p class="cat-label">five attachments · snap strip</p>
          <AttachmentGrid :attachments="gallery" />
        </div>
        <p class="voice" style="margin: 0">
          The strip opens the lightbox with the media-only list, so stepping never lands on a file
          that has no viewer. Arrow keys move between items; Escape closes.
        </p>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="16.2"
      title="AttachmentItem"
      note="A tile on its own: image through FileImage, muted video with a play overlay, icon cards for audio and generic files. Clicking media opens the lightbox; a generic file opens its download in a new tab."
    >
      <div class="cat-stage cat-row" style="align-items: start; gap: 16px">
        <div style="width: 180px">
          <div style="height: 120px">
            <AttachmentItem :attachment="feature" class="h-full w-full" />
          </div>
          <p class="cat-label" style="margin-top: 8px">image · cover</p>
        </div>
        <div style="width: 180px">
          <div style="height: 120px">
            <AttachmentItem
              :attachment="gallery[1]!"
              fit="contain"
              transparent
              class="h-full w-full"
            />
          </div>
          <p class="cat-label" style="margin-top: 8px">image · contain</p>
        </div>
        <div style="width: 180px">
          <div style="height: 120px">
            <AttachmentItem
              :attachment="{
                id: 'demo-audio',
                name: 'field-recording.mp3',
                mimeType: 'audio/mpeg',
                fileMeta: {},
              }"
              class="h-full w-full"
            />
          </div>
          <p class="cat-label" style="margin-top: 8px">audio card</p>
        </div>
        <div style="width: 180px">
          <div style="height: 120px">
            <AttachmentItem
              :attachment="{
                id: 'demo-file',
                name: 'survey-notes.pdf',
                mimeType: 'application/pdf',
                fileMeta: {},
              }"
              class="h-full w-full"
            />
          </div>
          <p class="cat-label" style="margin-top: 8px">file card</p>
        </div>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="16.3"
      title="FileImage"
      note="A Drive picture that fills its box: lazy bytes, a blurhash placeholder while they travel and a skeleton until the first paint. Source precedence is src, then an absolute file url, then an id-derived URL (thumbnail variant when the drive reports one)."
    >
      <div class="cat-stage cat-row" style="align-items: start; gap: 16px">
        <div style="width: 240px">
          <div class="h-36 overflow-hidden rounded-card">
            <FileImage :src="feature.url ?? ''" :alt="feature.name" />
          </div>
          <p class="cat-label" style="margin-top: 8px">direct src</p>
        </div>
        <div style="width: 240px">
          <FileImage :file="feature" :alt="feature.name" class="h-36 rounded-card" />
          <p class="cat-label" style="margin-top: 8px">file reference · blurhash</p>
        </div>
        <div style="width: 240px">
          <FileImage :file="missing" class="h-36 rounded-card">
            <template #fallback>
              <div class="attachment-fallback h-36 rounded-card bg-raised">
                <span class="attachment-fallback-name">No preview for this file</span>
              </div>
            </template>
          </FileImage>
          <p class="cat-label" style="margin-top: 8px">fallback slot</p>
        </div>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="16.4"
      title="MediaThumb"
      note="A picture cropped to fill its box, for avatars, covers and row tiles. It addresses the file id directly and lets object-fit crop; the default slot is the fallback when the file is missing or broken."
    >
      <div class="cat-stage cat-row" style="align-items: end; gap: 20px">
        <div>
          <span class="block size-16 overflow-hidden rounded-full">
            <MediaThumb :file="feature" alt="Aurora ridge" />
          </span>
          <p class="cat-label" style="margin-top: 8px">round · avatar</p>
        </div>
        <div>
          <span class="block h-24 w-36 overflow-hidden rounded-card">
            <MediaThumb :file="gallery[0]!" alt="Harbour at dawn" />
          </span>
          <p class="cat-label" style="margin-top: 8px">cover · rounded</p>
        </div>
        <div>
          <span
            class="flex size-16 items-center justify-center overflow-hidden rounded-full bg-raised text-2xs font-semibold text-dim"
          >
            <MediaThumb :file="missing" alt="">SD</MediaThumb>
          </span>
          <p class="cat-label" style="margin-top: 8px">fallback slot</p>
        </div>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="16.5"
      title="Props and shared state"
      note="The lightbox takes no props: it reads the app-wide useLightbox() store and mounts its native dialog per open. AttachmentGrid and AttachmentItem write to the same store."
    >
      <ConsolePanel title="Media API" description="Props and store methods" note="5 components">
        <div class="cat-table-scroll">
          <table class="ledger">
            <thead>
              <tr>
                <th scope="col">Component</th>
                <th scope="col">Prop / method</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in propRows" :key="`${row[0]}-${row[1]}`">
                <td class="font-semibold text-base-content">{{ row[0] }}</td>
                <td><code class="font-mono text-[11.5px] text-dim">{{ row[1] }}</code></td>
                <td class="font-mono text-[11.5px] text-faint">{{ row[2] }}</td>
                <td class="numeric">{{ row[3] }}</td>
                <td class="text-dim">{{ row[4] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ConsolePanel>
    </SpecEntry>

    <!-- Mounted once per page; the dialog itself appears per open. -->
    <Lightbox />
  </section>
</template>
