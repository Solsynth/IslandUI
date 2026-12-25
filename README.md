<div align="left"><h1>Island UI</h1></div>

`@solsynth/island-ui`

The shared console design system for the Solar Network fleet: theme tokens,
base chrome, component classes and Vue 3 components in one package. It is the
implementation of [`docs/ui-guidelines.md`](docs/ui-guidelines.md), drawn from
FloatLand's console practice, Stargate's console design system, the Express
console shell and FloatLand's reader-facing surfaces.

```
IslandUI/
  src/styles/index.css     complete stylesheet: Tailwind 4 + daisyUI 5 + theme
  src/styles/theme.css     themes, tokens, base and component classes
  src/styles/{chrome,shell,markdown,media,files}.css   component layers
  src/components/          29 Vue 3 components
  src/lib/                 API client, config, files, drive picker/upload, lightbox, markdown
  src/index.ts             package entry (components, libs, types, plugin)
  src/types.ts             ConsoleTab, NoticeItem, ThemeName
  src/types/               chrome, shell, media, drive, picker and upload contracts
  catalog/                 live catalog: every token and component, both themes
  docs/ui-guidelines.md    the design rules, component usage and migration map
```

## Install

The package is published to GitHub Packages from GitHub Actions. Add the
scoped registry and a GitHub token in the project's `.npmrc`, then install:

```ini
@solsynth:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```sh
bun add @solsynth/island-ui
```

The token needs the `read:packages` scope (a classic PAT or fine-grained
token with package read access). Keep it in your environment or a
machine-level `.npmrc`, never in the repository. When a machine cannot use the
registry, every tagged release attaches `solsynth-island-ui-<version>.tgz` to
its GitHub Release as a credential-free fallback:

```sh
curl -fsSL -o solsynth-island-ui-0.3.4.tgz \
  https://github.com/Solsynth/IslandUI/releases/download/v0.3.4/solsynth-island-ui-0.3.4.tgz
bun add ./solsynth-island-ui-0.3.4.tgz
```

Peer requirements: `vue ^3.5`, `tailwindcss ^4`, `daisyui ^5`. Fonts stay
app-owned (import `@fontsource/nunito` 400/600/700 and
`@fontsource/ibm-plex-mono` 400/500, or self-host the same files). Runtime
dependencies come with the package: `markdown-it ^14` (markdown rendering),
`@unlazy/vue ^3` (lazy images in `FileImage`), `@carbon/icons-vue` (library
glyphs).

## Use

Replace the duplicated shared half of the app's `main.css` with one import and
keep app-specific sections below it:

```css
@import "@solsynth/island-ui/styles.css";
```

`styles.css` loads Tailwind CSS, daisyUI (without its optional `indicator` and
`status` plugins), both console themes, base chrome and every component class,
and tells Tailwind to scan the package's components for utility classes.
`chrome.css`, `shell.css`, `markdown.css`, `media.css` and `files.css` are
imported after `theme.css`.

If the app already imports Tailwind and daisyUI itself, import the tokens and
layers instead:

```css
@import "tailwindcss";
@plugin "daisyui" { themes: false; exclude: indicator, status; };
@import "@solsynth/island-ui/theme.css";
```

Components are imported by name; unused ones are tree-shaken:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ConsolePanel, TextField } from '@solsynth/island-ui'

const name = ref('')
</script>

<template>
  <ConsolePanel title="Storage pools" note="3 pools">
    <TextField v-model="name" label="Pool name" />
  </ConsolePanel>
</template>
```

`app.use(IslandUi)` from the default export registers all 29 components under
`Ui*` names (`UiTextField`, `UiTabBox`, `UiFilePicker`, `UiFileUpload`, …)
for prototypes and the catalog.

## Themes

The stylesheet declares two daisyUI themes:

| Choice | `data-theme` | Notes |
| --- | --- | --- |
| light | `console-light` | default when no attribute is set |
| dark | `console` | follows `prefers-color-scheme: dark` when not pinned |

Use the exported map instead of writing theme names in app code:

```ts
import { THEME_NAMES } from '@solsynth/island-ui'

document.documentElement.dataset.theme = THEME_NAMES.dark
// hand the choice back to the OS:
document.documentElement.removeAttribute('data-theme')
```

Apps keep their own storage keys and preference stores. `src/styles/index.css`
documents the palette; `catalog/` shows both readings side by side. `ThemeToggle`
is a `v-model` button that emits the next `ThemeChoice` and exposes
`aria-pressed` for the dark state.

## Components

### Console components

| Export | Notes |
| --- | --- |
| `TextField` | `input`, `select` or `textarea` with a floating caption; `v-model`; attrs fall through to the control |
| `ConsolePanel` | grouped region: `title`, `description`, `note`, `icon`, `tone`, `flush`; `header` / `footer` slots |
| `PageHeader` | route title, description, `meta` and `actions` slots |
| `TabBox` | route tabs (`to`) and local tabs; `active`, `label`, `flush`, `linkComponent`; `@select` |
| `ConfirmAction` | native `<dialog>` confirmation; `title`, `body`, `action`, `tone`, `busy`, `cancelLabel`, `workingLabel`; `@confirm` / `@cancel` |
| `StatusNotice` | presentational toast stack; `items`, `dismissLabel`; `@dismiss` |
| `EmptyState` | `icon`, `title`, `body`, default slot for the next action |
| `IconButton` | `label` (accessible name and tooltip), `tone`, `size`, `disabled`; default slot for the icon |
| `CopyButton` | `value`, `label`, `copiedLabel`, `resetAfter`; `@copied` |
| `LoadingSkeleton` | `variant` (`columns` / `rows` / `feed`), `rows`, `columns`, `header`, `rules`, `height`, `compact` |
| `UserAvatar` | `src`, `name`, `size` (`xs`–`lg`), `square`; initials or glyph fallback |
| `AppMark` | `src`, `name`, `size` (px), `shape` (`chip` / `mark` / `round`); monogram or glyph fallback |

### Chrome

| Export | Notes |
| --- | --- |
| `AppBar` | sticky header; `sticky`, `claimed` (`scroll` / `always` / `never`); `start`, default and `actions` slots |
| `BrandLockup` | mark tile, wordmark and optional `tagline`; optional `src` with glyph fallback |
| `AppBarNav` | horizontal destination strip from `AppBarNavItem[]`; route links or local buttons; `@select` |
| `AccountMenu` | signed-in avatar dropdown (`items` rows, `@signout`) or signed-out sign-in button (`signInUrl`, `signInLabel`, `signOutLabel`) |
| `LocaleSwitch` | native compact select from `LocaleOption[]`; `v-model`, `label` |
| `ThemeToggle` | light/dark button; `v-model` `ThemeChoice`, action-named label, `aria-pressed` |
| `PageFooter` | quiet footer row; `copyright` prop, `links` slot |

### Layout

| Export | Notes |
| --- | --- |
| `AppShell` | titlebar + desktop sidebar (collapsible icon rail) + mobile drawer; `v-model:sidebar-open`, `v-model:collapsed`; `titlebar`, `sidebar`, `sidebarFooter` and default slots |
| `SideNav` | console sidebar rows from `SideNavItem[]`; route links or local buttons; `@select`; `footer` slot; reads the shell's collapsed state |

### Markdown

| Export | Notes |
| --- | --- |
| `MarkdownContent` | renders `content` with the shared `markdown-it` pipeline; `embedPosts` turns a standalone Solar post link into a preview via the `postEmbed` component (plain link when absent) |

### Media

| Export | Notes |
| --- | --- |
| `FileImage` | lazy Drive picture; `file`, `src`, `alt`, `loading`; blurhash placeholder, skeleton and `fallback` slot |
| `MediaThumb` | cropped Drive picture for avatars, covers and rows; `file`, `alt`; default slot fallback |
| `AttachmentItem` | one attachment tile (image, video, audio, file); `attachment`, `clickable`, `flush`, `fit`, `transparent`; `@click` |
| `AttachmentGrid` | single box at the file's ratio or a horizontal snap strip; `attachments`, `maxHeight`, `maxVisible`, `flush`; tiles open the lightbox |
| `Lightbox` | full-viewport `<dialog>` viewer fed by the `useLightbox()` store; arrows, zoom, download, Escape and backdrop close |

### Files

No iframe, no second page and no postMessage handshake: `FilePicker` and
`FileUpload` call the drive API through one `DriveClient`.

| Export | Notes |
| --- | --- |
| `createDriveClient` | one native drive transport: `list`, `unindexed`, `breadcrumb`, `file`, `upload`, `cancelUpload`; `baseUrl` defaults to `${driveBaseUrl}/drive` |
| `FilePicker` | native `<dialog>` file/folder browser; `v-model:open`, `client`, `options` (`view`, `multiple`, `mimeTypes`, `kinds`, `extensions`, `startFolderId`, `upload`, `allowUnindexed`, `title`, `description`, `emptyHint`, `pageSize`), `labels`, `dismissible`; emits `picked` (`PickedFile[]`), `cancelled`, `error`, `update:open` |
| `FileUpload` | dropzone or `variant="button"` uploader with a queue; `client`, `parentId`, `indexed`, `multiple`, `accept`, `maxSize`, `disabled`, `showQueue`, `labels`; emits `uploaded`, `error`, `update:busy` |
| `useFileUploads` | headless queue for custom controls: `tasks`, `busy`, `enqueue`, `cancel`, `retry`, `remove`, `clearFinished`, `reset` |
| `driveFileKind`, `driveFileGroup`, `driveFileMime`, `driveFileSize`, `driveFileIsPublic`, `toFileAttachment`, `formatBytes`, `isFileSelectable`, `normalizePickerOptions`, `pickerAcceptAttribute` | presentation, filtering and conversion helpers |

A picker replaces the old SnFS iframe embed with one component:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FilePicker, createDriveClient, type PickedFile } from '@solsynth/island-ui'

const drive = createDriveClient()
const open = ref(false)
const picked = ref<PickedFile[]>([])

function onPicked(files: PickedFile[]) {
  picked.value = files
}
</script>

<template>
  <button type="button" class="btn btn-primary btn-sm" @click="open = true">
    Choose files
  </button>
  <FilePicker
    v-model:open="open"
    :client="drive"
    :options="{ multiple: true, mimeTypes: ['image/*'], upload: true }"
    @picked="onPicked"
  />
</template>
```

`FileUpload` takes the same client; files upload straight to the drive with
presigned PUT, multipart and proxied fallback handled inside the client:

```vue
<FileUpload :client="drive" parent-id="folder-id" accept="image/*" @uploaded="onUploaded" />
```

### Exports

| Export | Kind | Notes |
| --- | --- | --- |
| `THEME_NAMES` | const | `{ light: 'console-light', dark: 'console' }` |
| `components` | const | map of all 29 `Ui*` global names to components |
| `configureIsland`, `getIslandConfig` | functions | module-level `driveBaseUrl` / `stickerBaseUrl` for media and markdown helpers; defaults point at `https://api.solian.app` |
| `createApiClient` | function | shared API client for one mount; see below |
| `createDriveClient`, `getDriveApiBase`, `uploadDriveFile` | functions | native drive transport for pickers and uploads; `DriveClient` contract |
| `ApiError` | class | typed API failure: `status`, `code`, `detail?`, `traceId?`, `errors?`, `meta?`, `useProxiedUpload`; `isUnauthenticated`, `hasCode(code)` |
| `snakeToCamel`, `camelToSnake` | functions | deep key conversion over plain objects and arrays |
| `renderMarkdown`, `renderMarkdownSegments` | functions | `markdown-it` pipeline output (`html: false`); `renderMarkdownSegments` splits out post embeds |
| `getFileUrl`, `resolveFileUrl`, `getFileKind`, `getBlurhash`, `getAspectRatio` | functions | Drive URL and attachment metadata helpers |
| `driveFileKind`, `driveFileGroup`, `driveFileMime`, `driveFileSize`, `driveFileIsPublic`, `toFileAttachment`, `formatBytes`, `isFileSelectable`, `normalizePickerOptions`, `pickerAcceptAttribute` | functions | picker filtering and Drive presentation helpers |
| `useLightbox`, `useFilePickerBrowser`, `useFileUploads` | functions | shared stores/composables: viewer, picker browser and upload queue |
| `ConsoleTab`, `NoticeItem`, `ThemeName` | types | shared console prop types |
| `SideNavItem`, `FileAttachment`, `FileKind` | types | shell and media contracts |
| `DriveFile`, `DriveClient`, `DriveUploadOptions`, `FilePickerOptions`, `PickedFile`, `FilePickerLabels`, `FileUploadLabels`, `FileUploadTask` | types | files contracts; labels default to English and accept `labels` overrides |
| `AppBarNavItem`, `AccountIdentity`, `AccountMenuItem`, `AppBarClaimed`, `ThemeChoice`, `LocaleOption`, `IslandConfig`, `ApiClient*`, `ApiPage`, `MarkdownSegment`, … | types | chrome, config, API and markdown contracts |

## API client and config

`configureIsland({ driveBaseUrl, stickerBaseUrl })` points `getFileUrl`,
`resolveFileUrl`, `FileImage`, `MediaThumb`, `AttachmentItem`, the lightbox and
the markdown sticker/solian plugins at a fleet deployment. Call it once during
app bootstrap before rendering media. `getIslandConfig()` returns a copy.

`createApiClient(options)` builds one client per API mount:

| Option | Default | Notes |
| --- | --- | --- |
| `baseUrl` | `''` | mount without a trailing slash; empty keeps requests same-origin |
| `credentials` | `include` cross-origin, `same-origin` otherwise | fetch credentials mode |
| `snakeToCamel` | `true` | convert response JSON keys to camelCase; requests are sent as given |
| `headers` | none | extra headers for every request, or a function evaluated per request (e.g. a rotating bearer token); request headers override |
| `onUnauthorized` | none | session hook for 401; replace later with `client.setOnUnauthorized(fn)` or clear with `null` |

Methods:

| Method | Notes |
| --- | --- |
| `request<T>(path, init?)` | JSON request; a plain object `body` is serialized with `Content-Type: application/json` |
| `requestForm<T>(path, body, init?)` | urlencoded `POST` (`application/x-www-form-urlencoded`) |
| `requestBlob(path, init?)` | binary download |
| `requestPage<T>(path, init?)` | `{ data, count }`; `count` comes from `X-Total`, falling back to the page length |

Failures throw `ApiError`. Network failures surface as `status: 0` with code
`NETWORK_ERROR`; `use_proxied_upload` in an error body sets
`error.useProxiedUpload`. On a 401 with a handler, concurrent failures share
one in-flight `onUnauthorized()` call; the request is retried once after it
settles, and the retried 401 throws.

```ts
import { configureIsland, createApiClient } from '@solsynth/island-ui'

configureIsland({ driveBaseUrl: 'https://api.solian.app' })

export const api = createApiClient({
  baseUrl: '/api',
  onUnauthorized: () => session.refresh(),
})
```

## Drive picker and uploads

Create one client per deployment and pass it to both components:

```ts
import { createDriveClient, configureIsland } from '@solsynth/island-ui'

configureIsland({ driveBaseUrl: 'https://api.solian.app' })
export const drive = createDriveClient()
// gateway mount: https://api.solian.app/drive
// same-origin DysonFS master: createDriveClient({ baseUrl: '/api' })
```

`DriveClient` is an interface (`list`, `unindexed`, `breadcrumb`, `file`,
`upload`, `cancelUpload`), so the catalog and app tests can pass an in-memory
implementation without touching the network. `upload` speaks the direct
presigned PUT path, multipart above 64 MB, and the proxied form fallback on
`use_proxied_upload`, status 0, 404, 405 or 5xx. `cancelUpload` best-effort
cancels a prepared task. Pass `headers` (or `headers: () => ({ Authorization:
'Bearer …' })`) to `createDriveClient` when the deployment uses a bearer token
instead of a cookie.

`FilePicker` emits `PickedFile[]`: `id`, `name`, `isFolder`, `mimeType`, `size`,
`extension`, `kind`, `parentId`, `createdAt`, `updatedAt`, `isPublic`, and the
untouched API row as `file`. Use `toFileAttachment(picked)` to feed
`FileImage`/`AttachmentGrid`, or keep `file.permissionStatus` for public-grant
checks. Uploads from the picker's Drive tab join the open folder; uploads from
the Uploads tab use `indexed: false` so a one-off attachment does not appear in
the user's drive tree.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { FilePicker, createDriveClient, type PickedFile } from '@solsynth/island-ui'

const drive = createDriveClient()
const open = ref(false)
const picked = ref<PickedFile[]>([])
</script>

<template>
  <button type="button" class="btn btn-primary btn-sm" @click="open = true">
    Choose files
  </button>
  <FilePicker
    v-model:open="open"
    :client="drive"
    :options="{ multiple: true, mimeTypes: ['image/*'], upload: true }"
    @picked="(files) => (picked = files)"
  />
</template>
```

`FileUpload` takes the same client; files upload straight to the drive with
progress, cancel and retry built in:

```vue
<FileUpload :client="drive" parent-id="folder-id" accept="image/*" @uploaded="onUploaded" />
```

## Markdown

`renderMarkdown(content, { embedPosts? })` runs `markdown-it` with
`html: false`, `breaks: true`, `linkify: true` and six plugins: `mention`
(`@user` / `@user/domain` chips), `sticker` (`:name+id:` lookup against
`stickerBaseUrl`), `highlight` (`==text==`), `spoiler` (`=!text!=`, click or
Enter/Space to reveal), `solian` (`solian://` links and file images) and
`postEmbed` (standalone Solar post links, rendered as segments for
`MarkdownContent`). Raw HTML stays escaped; use `MarkdownContent` rather than
`v-html` so post previews mount as real components.

## Media

`FileAttachment` (`src/types/media.ts`) is the shared file reference:
`{ id, name, url?, mimeType, hasCompression?, hasThumbnail?, fileMeta }`.
`resolveFileUrl(file, 'thumbnail'?)` prefers an absolute `url`, otherwise builds
`{driveBaseUrl}/drive/files/{id}`. `FileImage` lazy-loads through `@unlazy/vue`
with a blurhash placeholder and skeleton; `AttachmentGrid` and `AttachmentItem`
open media in the shared `Lightbox`, which is mounted once per page and driven
by `useLightbox()`.

## Scripts

```sh
bun run check         # type-check, unit tests, library build, catalog build
bun run test:unit     # vitest (jsdom)
bun run build         # dist/index.js + dist/index.d.ts
bun run catalog:dev   # live catalog on the Vite dev server
bun run catalog:build # static catalog into catalog/dist
bun run type-check    # vue-tsc --noEmit
```

## Publishing and release tarball fallback

The package lives at
[`SoSYS/IslandUI`](https://src.solsynth.dev/SoSYS/IslandUI) (mirrored at
[`Solsynth/IslandUI`](https://github.com/Solsynth/IslandUI)).
`.github/workflows/publish.yml` runs `bun run check` on every `v*` tag and
publishes `@solsynth/island-ui` to
GitHub Packages (`https://npm.pkg.github.com`) with `GITHUB_TOKEN`; no local
token is needed for releases. It also packs the tarball, attaches it to the
GitHub Release and reinstalls the published version in a clean project to
verify the registry. Cut a release by committing the bump, tagging, and
pushing both remotes:

```sh
cd IslandUI
npm version patch      # 0.3.4 → 0.3.5 (or minor for features)
git push origin main --tags && git push github main --tags
```

`dist/` is generated by `prepack` and ignored by Git; it is never committed.
For credential-free or air-gapped builds, download the release tarball from
GitHub Releases and vendor it under the consuming app's `web/vendor/`
directory (`file:./vendor/…`) as a bridge. Move each app's dependency to the
new version and refresh its lockfile; pin an exact version in every app so
installs are reproducible.

> `ghcr.io` hosts OCI images, not npm packages. The component library uses the
> GitHub npm registry; the catalog could additionally be shipped as a
> `ghcr.io` image if a hosted preview is needed.

## Migrating an existing console

`docs/ui-guidelines.md` §11 maps the duplicated local components to their
shared replacements and lists the rollout order per web project. The short
version:

1. Add `@solsynth/island-ui` from GitHub Packages (pinned version) or a
   release tarball; refresh the lockfile.
2. Replace the shared prefix of `main.css` with
   `@import "@solsynth/island-ui/styles.css";`.
3. Switch theme names to `THEME_NAMES` (`console` / `console-light`).
4. Replace local duplicate component imports with `@solsynth/island-ui`, adapt the
   props that changed (`AppMark`/`UserAvatar` take `src`; `StatusNotice` takes
   `items`; `CopyButton`, `ConfirmAction` take localized labels), then delete
   the old files.
5. Adopt the v0.2.0 chrome/shell (`AppShell`, `SideNav`, `AppBar`), markdown
   and media layers; wire API clients to `createApiClient` and call
   `configureIsland()` once at boot.
6. Replace iframe pickers and ad-hoc uploads with `FilePicker` / `FileUpload`
   bound to `createDriveClient()` (see §11.5 of the guidelines): delete the
   frame SDK load, postMessage plumbing and grant fetch.
7. Run the app's type-check, unit tests and production build; inspect both
   themes and a narrow viewport.

## Catalog

`catalog/` is a Vite app that exercises the library directly from `src/`. It has
eight sections — Foundations, Chrome, Layout, Components, Markdown, Media,
Files and Rules — covering tokens, type roles, geometry, motion curves, every component in
its states, the copy and accessibility rules, and the adoption snippet. It is
the visual proof for a change to the stylesheet or any component:

```sh
bun run catalog:dev
```
