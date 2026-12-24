<script setup lang="ts">
import MarkdownContent from '../../src/components/MarkdownContent.vue'
import SpecEntry from '../components/SpecEntry.vue'

const diagram = 'data:image/png;base64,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'

const sample = [
  '# Storage pools',
  '',
  'A pool is a **group of volumes** on one node. Read the [storage guide](https://solian.app/docs/storage) before you move data.',
  '',
  '- Create a pool per node',
  '- Replicate nightly to the remote site',
  '- Keep `release-signing.pub` beside the release',
  '',
  '## Team',
  '',
  'Ping @u/aurora or @u/grace when a transfer stalls. Mark the window ==important== and fold the rest =!until the release ships!=.',
  '',
  '```ts',
  'const pool = await drive.pools.create({',
  '  node: "eu-central",',
  '  replicas: 2,',
  '})',
  '```',
  '',
  `![Three pools linked to a remote site](${diagram})`,
  '',
  '> Volumes live in pools. Objects live in volumes.',
].join('\n')

const compactSample =
  'Nightly replication finished **12 minutes ago**. Pools on @u/aurora are ==healthy==. See `sync.log` or [status](https://solian.app/status).'

const props = [
  ['content', 'string', 'Markdown source rendered into prose.'],
  ['embedPosts', 'boolean = false', 'Render a standalone Solar Network post link as an inline preview instead of a link.'],
  ['postEmbed', 'Component', 'Mounts the post preview and receives the post id as `postId`. Without it, the post URL stays a plain link.'],
] as const

const vocabulary = [
  ['==highlight==', 'Warning-tinted `<mark class="highlight">`.'],
  ['=!spoiler!=', 'A button-like spoiler span; click, Enter or Space reveals it.'],
  ['@u/name', 'Account mention chip linking to `/accounts/name`; `@r/` realms and `@p/` publishers do the same.'],
  ['@name', 'Plain account mention chip linking to `/accounts/name`.'],
  [':prefix+name:', 'Sticker placeholder (`:name:` with its prefix) resolved through the configured sticker lookup.'],
  ['solian://…', 'Link rewritten to an internal path, keeping `data-solian-href` for the original scheme.'],
  ['solian://files/<id>', 'Image rewritten to `${driveBaseUrl}/drive/files/<id>` with lazy loading.'],
] as const
</script>

<template>
  <section id="markdown" class="cat-section" data-nav>
    <header class="cat-section-head">
      <span class="cat-section-num">15</span>
      <div>
        <h2>Markdown</h2>
        <p class="cat-section-lede">
          Post content is the one reading surface in the console. The pipeline is plain
          markdown-it with the fleet's mention, sticker, highlight, spoiler, internal-link and
          post-embed rules; styling reads from the same theme tokens as every panel.
        </p>
      </div>
    </header>

    <SpecEntry
      mark="15.1"
      title="MarkdownContent"
      note="Raw HTML stays escaped. Mentions, highlight, spoilers, fenced code and solian:// links are parsed by the shared pipeline; the host app supplies postEmbed only where previews belong."
    >
      <div class="cat-stage">
        <MarkdownContent :content="sample" class="markdown" />
      </div>
    </SpecEntry>

    <SpecEntry
      mark="15.2"
      title="Compact reading"
      note="Add .markdown-compact for previews and reply snippets: one rank down from the full reading size with tighter leading."
    >
      <div class="cat-stage">
        <MarkdownContent :content="compactSample" class="markdown markdown-compact" />
      </div>
    </SpecEntry>

    <SpecEntry
      mark="15.3"
      title="Props"
      note="Content is always sanitized by rendering with html disabled; embedPosts is opt-in because a card inside a card reads wrong in feeds."
    >
      <div class="cat-table-scroll">
        <table class="ledger cat-ledger-start">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Role</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[name, type, role] in props" :key="name">
              <td>
                <code class="font-mono text-[11.5px] text-base-content">{{ name }}</code>
              </td>
              <td>
                <code class="font-mono text-[11.5px] text-faint">{{ type }}</code>
              </td>
              <td class="text-dim">{{ role }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SpecEntry>

    <SpecEntry
      mark="15.4"
      title="Plugin vocabulary"
      note="The parser extends markdown-it in one pass. Each extension owns its renderer rule, so HTML from one consumer looks the same in every app."
    >
      <div class="cat-table-scroll">
        <table class="ledger cat-ledger-start">
          <thead>
            <tr>
              <th scope="col">Syntax</th>
              <th scope="col">Renders as</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[syntax, result] in vocabulary" :key="syntax">
              <td>
                <code class="font-mono text-[11.5px] text-base-content">{{ syntax }}</code>
              </td>
              <td class="text-dim">{{ result }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SpecEntry>
  </section>
</template>
