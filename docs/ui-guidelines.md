# Solar Network console UI guidelines

The single reference for UI work across the Solar Network web surfaces in
LightHouse, LightBeam and FloatLand. It consolidates the Stargate console
design system (the fleet's system of record for principles and component
semantics) with FloatLand's console practice (the most complete implementation
of the Solian ramp, radius scale, field and surface classes) into one
package, [`@solsynth/island-ui`](../README.md), and one set of rules.

Where this document and a per-app design note disagree on a number, this
document and the library's CSS win. The per-app documents remain useful for
route maps, shells and feature-level rationale:

- `LightHouse/internal/stargate/docs/design-system.md` (principles, flows, shells)
- `LightHouse/internal/filesystem/web/docs/design-system.md` (SnFS console)
- `LightBeam/internal/express/docs/DESIGN_SYSTEM.md` (Express console)
- `LightHouse/internal/filesystem/web/docs/design-system.md` also mirrors the module copy.

The live catalog (`bun run catalog:dev` in `IslandUI/`) shows every token and
component in both themes; use it as the visual reference when adding screens.

## 1. Principles

1. **A calm instrument, not a dashboard.** The interface reports state and
   gets out of the way. No hero metrics, no decorative gradients, no chrome
   that does not carry information.
2. **One signal color.** Indigo (`primary`) marks the action or the current
   location. Semantic colors appear only when state needs them; `accent`
   marks privilege and secondary emphasis.
3. **Machine data and human explanation are typeset differently.** Nunito is
   the interface and the voice — labels, guidance, titles, buttons. IBM Plex
   Mono is reserved for strings a person checks character by character:
   secrets, slugs, hashes, versions, one-time codes.
4. **Blocks, not rules.** Content areas are separated by surface tone,
   spacing and corners. Hairlines survive only where they encode structure:
   ledger rows, table headers, modal section bands, field outlines and the
   focused control.
5. **Boldness in one place.** The surface hierarchy, the shared neutral ramp
   and the Nunito typography carry the identity; everything else stays quiet.
   Spend one bold move per screen, not one per section.
6. **Shared geometry with Solian.** Corner radii come from Solian's
   `SolRadius` scale: mark 8, chip 12, field/control 16, card 20, sheet 28.
   Roundness is a family, not a per-page choice.
7. **A field is a filled well with a floating caption.** One component and one
   class family cover every control. There is no underline, no accent bar and
   no second input style.
8. **Chrome gives way to content.** A titlebar, app bar and footer carry
   navigation, identity and page-level controls; they never compete with the
   reading surface. The bar claims its tonal plate only when the page moves,
   or stays flat on a dedicated console.
9. **One reading surface, one media surface.** Markdown, attachments and the
   lightbox are shared so a post reads the same in FloatLand and in a console.

## 2. Web surfaces in scope

Six Vite SPAs in LightHouse and LightBeam, plus FloatLand (Nuxt). All use Vue
3.5, Tailwind CSS 4, daisyUI 5, self-hosted Nunito and IBM Plex Mono (or
Fontsource equivalents) and Carbon 16 icons (FloatLand additionally uses
Lucide for its public app chrome).

| Project | Stack notes | Theme names before | Shared CSS before | Local copies of shared components |
| --- | --- | --- | --- | --- |
| `LightHouse/internal/stargate/web` | Vue 3 + Vite SPA, vue-i18n, Pinia | `stargate`, `stargate-light` | 1214 lines | TextField, ConsolePanel, PageHeader, TabBox, StatusNotice, EmptyState, IconButton, CopyButton, ConfirmAction, AppMark, AccountAvatar, LoadingSkeleton |
| `Portal` (extracted from `LightHouse/internal/stargate/portal`) | Vite SPA, vue-i18n, Pinia, Cloudflare Pages | Adopted `console`, `console-light` (`THEME_NAMES`) | Imports `@solsynth/island-ui/styles.css` | Shared components adopted; app owns AdminRail, moderation pages, charts, data table and tickets |
| `LightHouse/internal/filesystem/web` | Vite SPA, vue-i18n, Pinia | `snfs`, `snfs-light` | 1503 lines | TextField, ConsolePanel, EmptyState, IconButton, CopyButton, AccountAvatar |
| `LightBeam/internal/express/web` | Vite SPA, vue-i18n, Pinia | `express`, `express-light` | 1898 lines | TextField, ConsolePanel, PageHeader, TabBox, StatusNotice, IconButton, CopyButton, ConfirmAction, AppMark, LoadingSkeleton |
| `LightBeam/internal/valve/web` | Vite SPA, Pinia | `valve`, `valve-light` | 1222 lines | TextField, ConsolePanel, PageHeader, TabBox, StatusNotice, EmptyState, IconButton, CopyButton, ConfirmAction, AccountAvatar |
| `LightBeam/internal/elecpostal/web` | Vite SPA, vue-i18n, Pinia | `elecpostal`, `elecpostal-light` | 1585 lines | LoadingSkeleton; NoticeToast plays the StatusNotice role |
| `FloatLand` | Nuxt 4 app, Pinia, `@nuxtjs/i18n`, Lucide, `vue-sonner` | `console`, `console-light` | 1762 lines | `app/components/console/`: TextField, ConsolePanel, PageHeader, TabBox, ConfirmAction, IconButton, LoadingSkeleton, UserAvatar; also `shared/` file picker pieces |

Every console had copied the same ramp and much of the same component markup;
several copies had already diverged in API (`CopyButton` localization,
`StatusNotice` marker vs icon, `AccountAvatar` vs `UserAvatar`, `AppMark`'s
`flat` vs `shape`). The shared package ends that drift.

## 3. What the shared system owns

`island-ui` publishes `@solsynth/island-ui`:

- `src/styles/index.css` — Tailwind CSS 4, daisyUI 5 (without `indicator` and
  `status`), both themes, tokens, base chrome and component classes.
- `src/styles/theme.css` — the same tokens, layers and `@source` directive for
  apps that already set up Tailwind themselves.
- 29 Vue components (see §7) with prop-driven localization and no router,
  store or i18n dependency, grouped into console components, chrome
  (`AppBar`, `BrandLockup`, `AppBarNav`, `AccountMenu`, `LocaleSwitch`,
  `ThemeToggle`, `PageFooter`), layout (`AppShell`, `SideNav`), markdown
  (`MarkdownContent`), media (`FileImage`, `MediaThumb`, `AttachmentItem`,
  `AttachmentGrid`, `Lightbox`) and files (`FilePicker`, `FileUpload`).
- `src/styles/chrome.css`, `shell.css`, `markdown.css`, `media.css` and
  `files.css` — the class layers for those groups, imported by `index.css`
  after `theme.css`.
- `src/lib/` — the shared API client (`createApiClient`, `ApiError`,
  `snakeToCamel`, `camelToSnake`), fleet configuration (`configureIsland`,
  `getIslandConfig`), Drive file URL/kind/aspect helpers, the native drive
  transport (`createDriveClient` / `DriveClient`), the picker browser and
  upload queue composables (`useFilePickerBrowser`, `useFileUploads`), the
  `useLightbox` store, and the `markdown-it` reading pipeline
  (`renderMarkdown`, `renderMarkdownSegments` with mention, sticker,
  highlight, spoiler, solian and postEmbed plugins; raw HTML disabled).
- `src/types/chrome.ts`, `types/shell.ts`, `types/media.ts`, `types/drive.ts`,
  `types/picker.ts`, `types/upload.ts` — exported prop and data contracts
  (`AppBarNavItem`, `AccountMenuItem`, `SideNavItem`, `FileAttachment`,
  `DriveFile`, `FilePickerOptions`, `PickedFile`, `FileUploadLabels`, …).
- `catalog/` — the live visual reference and interaction check, now eight
  sections (Foundations, Chrome, Layout, Components, Markdown, Media, Files,
  Rules).

The apps keep: route tables and width tiers, Pinia stores, i18n catalogs,
theme/locale persistence, page composition choices (which exemplar in §6
applies per surface), feature CSS (SnFS explorer, Express ledger stacking,
Elecpostal mail panes, portal charts and data tables), and fonts. API base
URLs and session refresh logic stay app-owned; they are passed into
`createApiClient` and `configureIsland`. Rails and app-specific components
stay app-level until a second app needs the same one.

## 4. Canonical decisions

These resolve the places where the six consoles and the docs had diverged.

| Topic | Divergence found | Canonical rule |
| --- | --- | --- |
| Theme names | Six consoles used app-prefixed themes; FloatLand used `console` / `console-light` | `console-light` (light, default) and `console` (dark, `prefersdark`). `THEME_NAMES` exports the mapping. Apps keep their own storage keys. |
| Neutral ramp | SnFS shipped its own slightly darker ramp (`#0f0e12` ground, `#f2edf2` light ground) | The shared ramp on every console: `#171618` / `#faf7f9`. SnFS gets this visual change when it migrates. |
| Field shape | Stargate's doc described a 10 px input / 6 px control outline with 52/48/36 px heights; shipped CSS in Stargate, SnFS and Express already used 16 px radii, and FloatLand's notch field used 44/40/32 px heights matching daisyUI's button tiers | FloatLand's filled well with floating caption and notched outline, 16 px radius, heights md 44 / sm 40 / xs 32. The doc's 10/6 px paragraph is superseded. |
| Button and control shape | Stargate doc said 6 px rounded rectangle; FloatLand practice changed controls to 16 px rectangles with no outline at rest | 16 px rounded rectangles for buttons, tabs and icon tiles; never capsules for square controls.|
| Panel caption | Stargate: 13 px semibold sentence case with optional icon tile; FloatLand: 11 px uppercase tracked label | `ConsolePanel` follows FloatLand's caption treatment but accepts the union of props (title, description, note, icon, tone, flush). |
| Tabs | Stargate doc says "boxed tab strip, active filled `base-300`"; FloatLand practice fills the active tab with raised stock (`bg-raised`) and a faint shadow | FloatLand's rail. `TabBox` takes route tabs (`to`) and local switches; it resolves the host's global `RouterLink` and accepts a `linkComponent` override. |
| Status toast | Stargate: uppercase `OK` / `ERROR` marker in text; Express: check/warning icons; FloatLand: vue-sonner in the public app | Stargate's `OK` / `ERROR` text marker, presentational `StatusNotice` fed by the app's notice store. |
| Copy button | Stargate/portal used vue-i18n keys internally; others passed raw text | `CopyButton` takes `label` and `copiedLabel` from the call site; emits `copied`. |
| App / user marks | `AppMark` took a Drive file ref and `flat`; `AccountAvatar` took an account type; FloatLand `UserAvatar` took `pictureId` and used `useFileUrls` | Both take a resolved `src` and `name`. `AppMark` takes pixel `size` and `shape` (`chip` / `mark` / `round`); `UserAvatar` takes `xs`–`lg` and `square`. Failure latches key on the URL. |
| Loading placeholder | Stargate used `skullet/vue`; FloatLand used a CSS `.skeleton` sweep with a feed variant | Shared `.skeleton` CSS and `LoadingSkeleton` with `columns` / `rows` / `feed`. No `skullet` dependency. |
| Localization | Components imported `useI18n()` and looked up `common.*` keys | Library components take labels as props (English defaults); catalogs stay app-owned. |
| Icons | All consoles used Carbon 16; FloatLand used Lucide | Library-internal glyphs are Carbon 16. Consumer slots (`#action`, `suffixIcon`, `LoadingSkeleton`, `IconButton`) accept any icon component. |
| Drive picking | Apps loaded `snfs-picker.js` and framed `/picker`, pausing on postMessage, bearer-handoff grants and a second stylesheet | Native `FilePicker` dialog + `FileUpload` bound to one `createDriveClient()`; no iframe, no postMessage, same theme tokens. Picked rows use camelized `DriveFile` and `PickedFile` (`id` is durable; `isPublic` reports the grant). |
| Uploads | Each app hand-rolled upload XHR/FormData calls (FloatLand's `uploadDriveFile`, SnFS's presigned/multipart/proxy code) | `DriveClient.upload` / `FileUpload` / `useFileUploads`: presigned PUT, multipart above 64 MB, proxied fallback, progress, cancel and retry in one place. |

## 5. Foundations

### 5.1 Color

Both themes live in `src/styles/theme.css` as daisyUI themes. Views use
semantic tokens, never raw hex values.

| Role | Token | Dark (`console`) | Light (`console-light`) |
| --- | --- | --- | --- |
| Page ground | `base-100` | `#171618` | `#faf7f9` |
| Panel | `base-200` | `#1d1d20` | `#f6f2f6` |
| Raised step | `base-300` | `#2e2e31` | `#e4e1e5` |
| Card sheet | `raised` | `#232326` | `#efebf0` |
| Tinted sheet | `tint` | `#262833` | `#e8e9f5` |
| Text | `base-content` | `#edeaee` | `#1f1f22` |
| Secondary text | `dim` | `#c8c5ca` | `#4b4b4f` |
| Faint text | `faint` | `#97959b` | `#636367` |
| Hairline | `line` | `#4b4b4f` | `#d3d1d5` |
| Soft hairline | `line-soft` | `#2a2a2d` | `#e9e6ea` |
| Field well | `field-fill` | `#232326` | `#efeaf0` |

| Signal / state | Token | Dark | Light | Use |
| --- | --- | --- | --- | --- |
| Signal | `primary` | `#bac3ff` | `#515b92` | Primary action, selection, focus, current location |
| Privilege | `accent` | `#d9bfcf` | `#6d5966` | Elevated sessions, trusted state |
| Success | `success` | `#a8d1a8` | `#315936` | OK, healthy, verified |
| Warning | `warning` | `#fdba55` | `#6f4800` | Pending, expiring, quota pressure |
| Error | `error` | `#ffb4ab` | `#9f352d` | Failure, destruction |
| Info | `info` | `#a1cce8` | `#2d5f79` | Neutral live state |

Field tones (`--field-fill`, `--field-fill-hover`, `--field-fill-focus`,
`--field-line`) are declared per theme, as are the card tones
(`--surface-raised`, `--surface-raised-hover`, `--surface-tint`).

Rules:

- Semantic colors are used as tints (`bg-error/12`) or as text on a tint of
  their own hue — never as a second decorative palette.
- In light mode a card is a step down in stock from the sheet; in dark mode it
  is a step up. Do not invert one theme to make the other.
- The renderer falls back to `console-light` when no `data-theme` is set;
  `console` applies automatically under `prefers-color-scheme: dark`. A stored
  choice pins the attribute; removing it hands the decision back to the OS.
- Declare `theme-color` for both schemes in the app's `index.html` so browser
  chrome follows the chosen theme.

### 5.2 Typography

Faces: **Nunito** 400 / 600 / 700 (+ 800 for catalog display), with Noto Sans
SC as the CJK fallback; **IBM Plex Mono** 400 / 500 for machine strings.
Fonts stay app-owned (self-hosted files or `@fontsource/*`).

| Role | Spec | Implementation |
| --- | --- | --- |
| Page title | 24 px, 20 px on mobile, 700, -0.01em | `PageHeader`, `h1.title` |
| Panel label | 11 px, 600, 0.16em tracking, uppercase | `ConsolePanel` title |
| Body | 13.5 px, 400, 1.55 leading | `body` default |
| Voice | 14 px, 400, 1.6 leading | `.voice` |
| Label | 11 px, 600, 0.14em tracking, uppercase | `.eyebrow`, `.field-label` |
| Metadata | 11 px | `text-2xs`, `text-faint` |
| Machine string | 11.5 px mono, -0.01em | `font-mono`, `.mono-id`, `.cat-inline-code` equivalents |
| Figures in columns | tabular numerals | `.numeric`; ledger cells opt in by default |

Rules: cap prose at roughly 80 characters (`.voice` blocks use
`max-w-2xl` / `max-w-prose` at most); do not mix faces inside a phrase; labels
do not use title case or full sentences; never use mono as the body default.

### 5.3 Geometry and spacing

| Radius token | Value | Tailwind | Use |
| --- | --- | --- | --- |
| `--radius-mark` | 8 px | `rounded-mark` | Inline art, small tiles |
| `--radius-chip` | 12 px | `rounded-chip` | Chips, notes, ledger cells, rows |
| `--radius-input` | 16 px | `rounded-input` | Inputs, selects, textareas |
| `--radius-control` | 16 px | `rounded-control` | Buttons, tabs, icon tiles |
| `--radius-card` | 20 px | `rounded-card` | Panels, plates, tab rails |
| `--radius-sheet` | 28 px | `rounded-sheet` | Dialogs, page sheets |

Spacing uses one 4 px unit plus named steps: `--spacing-page` 20 px,
`--spacing-page-wide` 32 px, `--spacing-section` 24 px, `--spacing-card`
20 px, `--spacing-field` 12 px (`px-page`, `gap-section`, …). Prefer gaps over
nested borders. Never write a raw `rounded-[Npx]` in a view.

Layout tiers and shells stay app-level; the library provides the blocks. The
fleet's recurring tiers are flow 460 px (sign-in, recovery, device), consent
and account 880 px, wide 1120 px (sessions, devices, developers, activity) and
full-bleed for admin. Stargate uses a centered opaque page card on a 20/32 px
gutter; SnFS and FloatLand use a sheet on a desk (ground outside, one rounded
working sheet); Express uses a top bar with a 256 px sidebar for console
routes only, capped at 1440 px.

- The page card is opaque. Backdrops belong to the gutter, never behind text.
- Never nest a bordered card inside the page card; group with tone and space.
- Admin/console shells may use full-bleed; content pages keep the card.

### 5.4 Motion

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.33, 1, 0.68, 1)` | Default settling, hover tones |
| `--ease-in` | `cubic-bezier(0.32, 0, 0.67, 0)` | Leaving elements |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Position swaps |
| `--ease-back` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Arrivals that overshoot home |

Durations: `--duration-fast` 120 ms for tonal feedback, `--duration-base`
180 ms (default), `--duration-slow` 260 ms for larger surfaces. Entrances use
160 ms with a 4–6 px rise; one orchestrated entrance per navigation, not a
fade-up on every section. Buttons sink 1 px on press. Nothing loops for
decoration (the skeleton sweep is the only ambient animation and stops under
reduced motion). All transitions and animations collapse under
`prefers-reduced-motion: reduce` (already handled in the shared CSS).

## 6. Choosing a layout: three exemplars

The fleet has three recurring surfaces, each proven in one app. Pick by the
reader's job, not by app name: a tool that people keep open all day wants a
console shell; a site that sells or explains one product wants a centered
sheet; a reader-facing site wants a scroll-claimed bar and a reading surface.
The components are shared across all three so an app can move a route from one
pattern to another without leaving the system.

### 6.1 Large tool with a sidebar — Express

`LightBeam/internal/express/web` is the reference: a titlebar over a 15 rem
desktop sidebar (collapsible to a 3.5 rem icon rail), a mobile drawer with
backdrop and scroll lock, and an app bar inside the titlebar. Use for admin,
release, workspace and multi-route consoles where navigation is persistent.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  AppBar, AppShell, BrandLockup, LocaleSwitch, SideNav, ThemeToggle,
  UserAvatar,
} from '@solsynth/island-ui'
import type { SideNavItem } from '@solsynth/island-ui'
import { Folder16, SettingsAdjust16 } from '@carbon/icons-vue'

const drawerOpen = ref(false)
const collapsed = ref(false)
const theme = ref<'light' | 'dark'>('light')
const locale = ref('en')
const nav: SideNavItem[] = [
  { key: 'releases', label: 'Releases', icon: Folder16, to: '/releases' },
  { key: 'settings', label: 'Settings', icon: SettingsAdjust16, to: '/settings' },
]
</script>

<template>
  <AppShell v-model:sidebar-open="drawerOpen" v-model:collapsed="collapsed">
    <template #titlebar>
      <AppBar claimed="always">
        <template #start>
          <BrandLockup name="Express" tagline="Release console" />
        </template>
        <template #actions>
          <LocaleSwitch v-model="locale" :locales="locales" />
          <ThemeToggle v-model="theme" />
          <UserAvatar name="Linus" size="sm" />
        </template>
      </AppBar>
    </template>
    <template #sidebar>
      <SideNav :items="nav" />
    </template>
    <RouterView />
  </AppShell>
</template>
```

The drawer is a `role="dialog"` with `aria-modal="true"`; the shell handles
Escape, the backdrop and body scroll lock. A route without a sidebar (sign-in,
device consent) keeps the same `AppBar` without `AppShell`.

### 6.2 Minimal console — Stargate

`LightHouse/internal/stargate/web` is the reference: a centered opaque sheet,
`ConsolePanel` regions separated by tone rather than rules, a compact `AppBar`
with `AppBarNav`, and a quiet `PageFooter` that carries the theme toggle and
locale switch. Use for account, session, developer and settings surfaces where
the page is a short form or list and the footer is the natural home for
preferences.

```vue
<template>
  <div class="min-h-dvh">
    <AppBar sticky :claimed="'always'">
      <template #start>
        <BrandLockup name="Stargate" />
      </template>
      <AppBarNav :items="nav" @select="onNavigate" />
      <template #actions>
        <AccountMenu
          :account="account"
          :items="accountItems"
          sign-in-url="/login"
          @signout="signOut"
        />
      </template>
    </AppBar>

    <main class="mx-auto w-full max-w-[1120px] px-page py-section">
      <PageHeader title="Sessions" description="Devices signed in to this account" />
      <ConsolePanel title="Active sessions" note="3 sessions">
        <!-- ledger or rows -->
      </ConsolePanel>
    </main>

    <div class="mx-auto w-full max-w-[1120px] px-page">
      <PageFooter copyright="© Solar Network">
        <template #links>
          <LocaleSwitch v-model="locale" :locales="locales" />
          <ThemeToggle v-model="theme" />
        </template>
      </PageFooter>
    </div>

    <StatusNotice :items="notices" @dismiss="dismiss" />
  </div>
</template>
```

One primary surface per route; do not add a sidebar to a minimal console route
just because the app's admin pages have one. Stargate's flow tier is 460 px for
sign-in/recovery and 880 px for consent/account.

### 6.3 Reader-facing site — FloatLand

`FloatLand` is the reference: a scroll-claimed `AppBar` with the brand lockup,
a horizontal nav and an account dropdown; a centered reading column using
`MarkdownContent`; `AttachmentGrid` and the lightbox for post media; a
`PageFooter` with locale and theme controls. Use for public sites where posts,
profiles and downloads are the content.

```vue
<template>
  <AppBar :claimed="'scroll'">
    <template #start>
      <BrandLockup name="FloatLand" tagline="Notes from the network" />
    </template>
    <AppBarNav :items="nav" @select="onNavigate" />
    <template #actions>
      <ThemeToggle v-model="theme" />
      <AccountMenu :account="account" :items="accountItems" sign-in-url="/login" @signout="signOut" />
    </template>
  </AppBar>

  <main class="mx-auto w-full max-w-[720px] px-page py-section">
    <article class="markdown">
      <MarkdownContent :content="post.content" />
    </article>
    <AttachmentGrid v-if="post.attachments.length" :attachments="post.attachments" :max-height="500" />
  </main>

  <PageFooter copyright="© Solar Network">
    <template #links>
      <LocaleSwitch v-model="locale" :locales="locales" />
    </template>
  </PageFooter>
  <Lightbox />
</template>
```

Feed cards and reply previews render `MarkdownContent` without `embedPosts` (a
card inside a card reads wrong); the full post sets `:embed-posts="true"` and
passes a `postEmbed` component. Mount `<Lightbox />` once per app page; the
`useLightbox()` store it reads is shared by `AttachmentGrid` and
`AttachmentItem`.

### 6.4 Picking guide

| Surface | Pattern | Composition |
| --- | --- | --- |
| Admin, release, workspace, multi-route tool | Express console | `AppShell` + `SideNav` + `AppBar` (titlebar), `claimed="always"` |
| Account, sessions, developers, settings, sign-in | Stargate minimal | centered sheet, `AppBar` + `AppBarNav`, `ConsolePanel`, `PageFooter` with `LocaleSwitch`/`ThemeToggle` |
| Public posts, profiles, feeds, downloads | FloatLand reader | `AppBar` with `claimed="scroll"`, `MarkdownContent`, `AttachmentGrid`, `Lightbox` |

All three use the same tokens, radii, `ConsolePanel`, `PageHeader`, fields and
notices. A route can choose its own pattern; a console's admin pages may use
the Express shell while its developer page uses the Stargate sheet.

### 6.5 File picking and uploading

The native components are the fleet default; do not embed `/picker` in an
iframe in new work or first-party apps.

- Create one client at module scope: `const drive = createDriveClient()` after
  `configureIsland({ driveBaseUrl })`, or pass
  `createDriveClient({ baseUrl: '/api' })` for a same-origin DysonFS master.
  Reuse that client for every picker and uploader on the page so cookie/bearer
  configuration lives in one place.
- Open `FilePicker` from the action that needs a file: a toolbar's "Choose
  files" button, a form's "Select from Drive" slot, or an artwork slot. Bind
  `v-model:open`; the component owns the native `<dialog>`, folder trail,
  search, keyboard navigation, selection across navigation and focus return.
- Use `view="files"` for attachments and artwork, `view="folders"` for a
  destination folder, and `view="any"` for mixed lists. Filter with
  `mimeTypes` (`image/*`), `kinds` (`image`, `document`, `code`, `data`, …) or
  `extensions`; rejected files stay visible but dimmed with "Not accepted", so
  a person can see why a row will not select.
- Set `upload: true` when a file may not exist yet. The Drive tab uploads into
  the open folder (`indexed: true`); the Uploads tab uses
  `indexed: false`/`/files/unindexed`, keeping one-off attachments out of the
  user's folder tree. Show the Uploads tab only when the app can display an
  unindexed file; `allowUnindexed: false` hides it.
- `FilePicker` emits `PickedFile[]`: use `id` as the durable reference and
  `toFileAttachment(picked)` to draw it with `FileImage`/`AttachmentGrid`.
  Reader-facing apps that need public bytes check `picked.isPublic` (or
  `driveFileIsPublic(picked.file)`) and send the person to share the file
  instead of silently storing a broken reference.
- Place `FileUpload` in a panel or form as the dropzone (default); use
  `variant="button"` in a toolbar. Set `parentId` to the target folder and
  `accept` / `maxSize` to match the picker's rules. Bind `@uploaded` to append
  the committed `DriveFile`; the component handles validation, queueing,
  progress, cancel, retry and clear-finished. `useFileUploads` exposes the same
  queue headlessly for custom controls.
- Translate copy with `labels` (`FilePickerLabels` / `FileUploadLabels`).
  Defaults are English; pass a partial map from the app's i18n catalog. Keep
  error sentences in the interface's voice ("This folder is not readable with
  this account."), not raw server text.
- For a bearer-token deployment pass a `headers` function that returns the
  `Authorization: Bearer …` header to `createDriveClient`; a same-site cookie
  deployment needs no headers. The upload proxy path uses the same headers and
  credentials mode as JSON requests.

## 7. Components

All 29 components are exported by name from `@solsynth/island-ui`. The default
export is an optional plugin that registers them as `Ui*`.

### Actions

**Buttons** — use daisyUI classes over the shared `.btn` base:

| Class | Use |
| --- | --- |
| `btn btn-primary` | The single committing action on a surface |
| `btn btn-outline` | Alternative flows; the only control that keeps a line |
| `btn btn-ghost` / `btn btn-quiet` | Secondary and cancel actions |
| `btn btn-error` | Destructive confirmation |
| Sizes `btn-xs` … `btn-lg` | Match the adjacent field tier (`btn-sm` with a `sm` field) |

One primary action per view. Buttons are tonal rectangles, never capsules.

**`IconButton`** — compact row/list/settings action: `label` is both the
accessible name and the native tooltip; `tone="danger"` turns the hover to the
error tone; `size` `xs` (default) or `sm`. Text actions are reserved for forms
and first-class choices.

**`CopyButton`** — compact chip with copy → checkmark feedback: `value`,
`label` ("Copy API key"), `copiedLabel` ("Copied API key"), `resetAfter`
(default 2000 ms); emits `copied`. On clipboard refusal it stays at rest
without emitting.

### Fields

**`TextField`** is the only form control. Props: `label`, `as`
(`input` | `textarea` | `select`), `size` (`md` 44 / `sm` 40 default / `xs`
32), `type`, `bare`, `invalid`, `hint`, `hintTone="warning"`, `placeholder`,
`disabled`, `rows`, `controlClass`, `rootClass`, `suffixIcon`, plus
`v-model` (with `.number` supported on selects) and `modelModifiers`. Slots:
default (options for a select), `suffix`, `action`. Exposes `focus()` and
`el`.

- Attributes fall through to the control, not the wrapper (`id`,
  `aria-label`, `inputmode`, `autocomplete`, `@keydown`, …). A caller `id`
  is preserved for existing `<label for>` elements.
- A caption exists only when `label` is set and `bare` is not. With a caption
  the well reserves the floating line; `md`/`sm`/`xs` heights match buttons.
- Focus is an inset 2 px ring in `primary`; invalid keeps a 1.5 px / 2 px
  `error` ring and tints the caption and hint; disabled dims the fill and text.
- Placeholders are examples (`name@example.com`, "Search objects"), never a
  repeat of the label.
- In a row with a button wrap both in `flex items-start gap-2` and give the
  field `root-class="min-w-0 flex-1"`.
- Do not hand-write `<input class="input">`, `<select class="select">` or a
  field label in a form. Raw `.input`, `.select`, `.textarea` are aligned to
  the same well and ring for chrome-level cases; they still need a visible
  caption or `aria-label`.

### Data

- **Ledger**: `table.ledger` is the only table style — tinted row bars with
  2 px spacing, no zebra stripes, uppercase 10.5 px headers, tabular figures,
  right-aligned last column. Wrap in `.table-bleed` inside a `ConsolePanel`
  so rows meet the card edge while cell text keeps the panel rhythm. Table
  headers use `scope="col"`; an action column carries a visually hidden name.
  Wide ledgers scroll horizontally on small viewports rather than crushing
  columns.
- **Chips**: `.chip`, `.chip-active` (light it with the signal tint),
  `.chip-count` (mono count inside a chip). Use for tags, filters, status.
  Replacement for a chip toggle should keep `aria-pressed` on buttons.
- **Notes**: one tinted block per message — `.note` plus `note-error`,
  `note-success`, `note-warning` or `note-quiet`. No left-rule paragraphs.
  Inline notes are for content that failed to load and field validation;
  action results go to `StatusNotice`.

### Surfaces

 **`ConsolePanel`** — the only grouped-region shell. Props: `title`,
`description`, `note`, `icon` (a component rendered in an `.icon-tile`),
`tone` (`default` | `danger`), `flush`. Slots: default, `header`, `footer`.
When `description` is absent the title centers vertically against the icon
and header actions, so no subtitle line is reserved. The default body uses
`px-5 py-4`; `flush` drops the inset for full-bleed lists. The danger tone
tints the whole panel with `error/8`.

**`PageHeader`** — one per route. Props: `title`, `description`. Slots:
`meta` (under the description) and `actions` (right-aligned, wraps under the
title on narrow cards). No bottom rule.

**`TabBox`** — `tabs: ConsoleTab[]` (`key`, `label`, optional `to`), `active`,
`label` (accessible name), `flush`, `linkComponent`. Emits `select(key)`.
Tabs with `to` render a link (`aria-current="page"`); the rest are toggle
buttons (`aria-pressed`). The strip scrolls horizontally instead of wrapping
and reveals the active tab on mount, selection change and resize. Route
tabs resolve the host app's globally registered `RouterLink`; pass
`linkComponent` for NuxtLink or another router link. Do not use underlined
tabs or a second tab style in local views.

**`EmptyState`** — `icon`, `title`, `body`, default slot for the action. With
a body, the title is a small caption and the explanation carries the weight;
without one, the title is the whole message. Always offer a next step.

### Feedback

**`StatusNotice`** — presentational floating stack: `items: NoticeItem[]`
(`id`, `tone: 'success' | 'error'`, `message`), `dismissLabel`; emits
`dismiss(id)`. Each item shows the uppercase `OK` (success) or `ERROR` marker,
the message and a dismiss control; errors use `role="alert"`, confirmations
`role="status"`. Apps keep the store and deadlines (recommended: errors 12 s,
confirmations 5 s). The stack sits at `z-[1100]`, above dialogs.

**`LoadingSkeleton`** — `variant` (`columns` | `rows` | `feed`), `rows`,
`columns` (width ratios), `header`, `rules` (tonal row bars), `height`,
`compact`. Bars are `aria-hidden`, carry no text and use the shared
`.skeleton` sweep. While a surface is loading, gate its count/pager copy
instead of printing `0 total`.

### Overlays

**`ConfirmAction`** — native `<dialog>` for destructive or irreversible steps.
Props: `title`, `body`, `action` (repeat the verb), `tone` (`error` |
`neutral`), `busy`, `cancelLabel`, `workingLabel`. Emits `confirm` and
`cancel`. Mount to open, unmount to close; the browser provides the top
layer, focus containment and Escape handling. While `busy`, both buttons are
disabled and the confirming button shows `workingLabel`. Creation/editing
forms use the app's dialog sheet with the shared `.sheet` corner; `ConfirmAction`
is the one confirmation surface.

### Identity

**`UserAvatar`** — round mark for people and publishers. Props: `src`
(resolved URL), `name`, `size` (`xs` 20 / `sm` 28 / `md` 36 / `lg` 48),
`square` (uses the mark radius). Falls back to initials, then a neutral glyph;
the failure latch keys on the URL, so a replaced picture retries.

**`AppMark`** — mark for apps, services, realms and workspaces. Props: `src`,
`name`, `size` (px, default 44), `shape` (`chip` default / `mark` / `round`).
Falls back to a monogram, then a neutral glyph. Resolve Drive file ids to
URLs in the caller (keep the resolver beside the API client).

### Chrome

| Component | Props | Slots / events |
| --- | --- | --- |
| `AppBar` | `sticky?`, `claimed?` (`scroll` / `always` / `never`) | slots `start`, default, `actions` |
| `BrandLockup` | `name`, `tagline?`, `src?` | — |
| `AppBarNav` | `items: AppBarNavItem[]` | `@select(item)` |
| `AccountMenu` | `account?`, `items?: AccountMenuItem[]`, `signInUrl?`, `signInLabel?`, `signOutLabel?` | `@signout` |
| `LocaleSwitch` | `locales: LocaleOption[]`, `modelValue`, `label?` | `v-model` / `update:modelValue` |
| `ThemeToggle` | `modelValue: ThemeChoice` | `v-model` / `update:modelValue` |
| `PageFooter` | `copyright?` | slot `links` |

**`AppBar`** — the sticky header above the page (`<header>`). Props: `sticky`
(default `true`) and `claimed` (`scroll` default / `always` / `never`). With
`scroll` it stays transparent until the page moves more than 4 px, then claims
its tonal plate; `always` pins the plate and `never` keeps it flat. Slots:
`start` (drawer toggle, `BrandLockup`), default (centre nav or search) and
`actions` (right rail: `LocaleSwitch`, `ThemeToggle`, `AccountMenu`). `sticky`
defaults to `true`; `claimed="scroll"` only listens while sticky.

**`BrandLockup`** — the product lockup. Props: `name` (bold wordmark),
`tagline` (faint second line), `src` (optional mark artwork; falls back to the
library glyph, with failure latch keyed on the URL). The lockup links nowhere
on its own; wrap it in `RouterLink` at the call site. The mark box is
`aria-hidden`, so the accessible name comes from the wordmark.

**`AppBarNav`** — horizontal destination strip. Props: `items:
AppBarNavItem[]` (`key`, `label`, `icon?`, `to?`, `visible?`, `active?`);
emits `select(item)`. Items with `to` render as route links through the host's
global `RouterLink`; others are local buttons. An item's `active` sets
`aria-current="page"` and `nav-tab-active`. Entries scroll horizontally and
never shrink; `visible: false` omits an entry.

**`AccountMenu`** — avatar dropdown when signed in, primary button when signed
out. Props: `account: AccountIdentity | null` (`name`, `handle`, `avatar?`),
`items?: AccountMenuItem[]` (`key`, `label`, `icon?`, `to?`, `external?`,
`danger?`), `signInUrl`, `signInLabel` ("Sign in"), `signOutLabel` ("Sign
out"); emits `signout`. It renders a native `details`/`summary` disclosure
with `aria-haspopup="menu"` and `aria-expanded`, a `role="menu"` list with
`menuitem` rows, an identity block and a separator before sign-out. `to` rows
use `RouterLink`; `external` rows open a new tab; `danger` rows take the error
tone and sign-out always does. The menu closes on a row press, on sign-out, on
Escape and on an outside click. With no account and no `signInUrl` it renders
nothing.

**`LocaleSwitch`** — compact native `<select>` for language. Props: `locales:
LocaleOption[]` (`value`, `label`), `modelValue`, `label` ("Language",
visually hidden); emits `update:modelValue`. Use in the footer or app bar; it
keeps native keyboard and mobile picker behavior.

**`ThemeToggle`** — the light/dark button. Prop: `modelValue: ThemeChoice`
(`light` | `dark`); emits `update:modelValue`. The glyph and label describe
the action the press will take ("Switch to dark theme"), and `aria-pressed`
reports the dark state. Wire it to the app's theme store, which writes
`THEME_NAMES` (or removes `data-theme` to follow the OS).

**`PageFooter`** — quiet page close: `copyright` on the left, `links` slot on
the right, under a soft top rule. The row wraps on narrow viewports. Theme,
locale and legal links belong here on reader-facing pages and minimal
consoles.

### Layout

| Component | Props | Slots / events |
| --- | --- | --- |
| `AppShell` | `sidebarOpen?`, `collapsed?` | slots `titlebar`, `sidebar`, `sidebarFooter`, default; `update:sidebarOpen`, `update:collapsed` |
| `SideNav` | `items: SideNavItem[]` | slot `footer`; `@select(item)` |

**`AppShell`** — the console shell: sticky titlebar, desktop sidebar that
collapses to a 3.5 rem icon rail, fixed mobile drawer with backdrop, and an
independently scrolling `<main>`. Props (both `v-model`-capable):
`sidebarOpen` (default `false`, `v-model:sidebar-open`) and `collapsed`
(default `false`, `v-model:collapsed`); emits `update:sidebarOpen` and
`update:collapsed`. Slots: `titlebar` (normally an `AppBar`), `sidebar`
(`SideNav` and companions), `sidebarFooter` and default (content). It provides
the collapsed state through `SHELL_COLLAPSED_KEY` so `SideNav` reacts without
prop drilling. Escape, backdrop click and the drawer close button emit
`update:sidebarOpen(false)`; the body gets scroll lock while the drawer is
open. The desktop layout starts at `64rem`; below that the sidebar is a drawer.

**`SideNav`** — console sidebar navigation (`<nav>`). Props: `items:
SideNavItem[]` (`key`, `label`, `icon?`, `to?`, `visible?`, `active?`); emits
`select(item)`; `footer` slot. Rows with `to` render through the host's global
`RouterLink`; others are buttons. `active` fills the row and sets
`aria-current="page"`; the active route-link class also styles. When the
enclosing `AppShell` is collapsed, labels are hidden and each row carries
`aria-label` and `title`.

### Markdown

| Component | Props | Notes |
| --- | --- | --- |
| `MarkdownContent` | `content`, `embedPosts?`, `postEmbed?` | renders through the shared `markdown-it` pipeline; no raw HTML |

**`MarkdownContent`** — the reading surface. Props: `content` (markdown
source), `embedPosts` (default `false`) and `postEmbed` (component that
receives the post id as `postId`). It renders through `markdown-it` ^14 with
`html: false`, `breaks: true`, `linkify: true` and six plugins: `mention`
(`@user` / `@user/domain` → `.mention-chip` links), `sticker`
(`:name+id:` → lookup against `stickerBaseUrl`), `highlight` (`==text==`),
`spoiler` (`=!text!=` → `.spoiler` toggled by click or Enter/Space), `solian`
(`solian://` links and `solian://files/` images) and `postEmbed` (standalone
Solar post URLs). `embedPosts` splits post previews into segments and mounts
`postEmbed` as a real component; without it, or without `postEmbed`, the post
URL stays a plain link. Raw HTML is never interpreted. Wrap the component (or
use the `.markdown` / `.markdown-compact` classes) for the reading scale.
Feed cards and reply previews keep `embedPosts` off.

### Media

| Component | Props | Events / slots |
| --- | --- | --- |
| `FileImage` | `file?`, `src?`, `alt?`, `loading?` | slot `fallback` |
| `MediaThumb` | `file?`, `alt?` | default slot fallback |
| `AttachmentItem` | `attachment`, `clickable?`, `flush?`, `fit?`, `transparent?` | `@click` |
| `AttachmentGrid` | `attachments`, `maxHeight?`, `maxVisible?`, `flush?` | opens the lightbox |
| `Lightbox` | — (reads `useLightbox()` state) | native dialog |

`FileAttachment` (`src/types/media.ts`) is the shared reference: `{ id, name,
url?, mimeType, hasCompression?, hasThumbnail?, fileMeta }`. `FileKind` is
`image` | `video` | `audio` | `file`. The helpers in `src/lib/files.ts`:
`getFileUrl(id, 'thumbnail'?)`, `resolveFileUrl(file, variant?)` (absolute
`url` wins, otherwise id against the configured drive), `getFileKind`
(MIME-first, extension fallback), `getBlurhash` and `getAspectRatio`.

**`FileImage`** — lazy Drive picture. Props: `file`, `src` (direct URL wins
over `file`), `alt` (default `''`), `loading` (`lazy` | `eager`); `fallback`
slot. It uses `@unlazy/vue` with a blurhash placeholder, a `.skeleton` until
first paint and a failure fallback. Use for content images; pass a meaningful
`alt`, or `alt=""` for decorative art.

**`MediaThumb`** — cropped Drive picture for avatars, covers and row
thumbnails. Props: `file`, `alt`; default slot fallback. It addresses the
file id directly (not a re-signed URL) and crops with `object-cover`.

**`AttachmentItem`** — one attachment tile. Props: `attachment`, `clickable`
(default `true`), `flush`, `fit` (`cover` default / `contain`), `transparent`;
emits `click`. Images render through `FileImage` (`alt` = file name), video
gets a play overlay, audio and generic files get an icon card. With
`clickable`, media opens the shared lightbox on this file and a generic file
opens its download URL in a new tab; `clickable="false"` emits `click` so a
parent can own the action.

**`AttachmentGrid`** — the feed's attachment collection. Props: `attachments:
FileAttachment[]`, `maxHeight` (default 500), `maxVisible` (default 6), `flush`.
One file draws at its own aspect ratio (flush clamps the ratio to `[0.1, 10]`
and fills empty bands with a blurred copy); several become a horizontal snap
strip with an `n/total` counter, scroll arrows and a show-more control past
`maxVisible`. Tiles open the lightbox on the media-only list so a PDF in the
middle does not break stepping. It renders nothing when `attachments` is
empty.

**`Lightbox`** — the full-viewport media viewer, mounted once per app page
(`<Lightbox />`), with no props. It reads the shared `useLightbox()` store
(`state`, `open(attachments, index)`, `close()`, `setCurrentIndex(i)`). The
stage is a native `<dialog aria-modal="true">`: empty-space click, Escape and
the close button dismiss; ArrowLeft/ArrowRight step; images fade in, zoom on
click or button and preload neighbours; video/audio autoplay with controls; a
failed load links the file in a new tab. Closing plays an exit animation
unless `prefers-reduced-motion: reduce`; body and document scroll are locked
while open.

### Files

| Component | Props | Events |
| --- | --- | --- |
| `FilePicker` | `open?` (`v-model:open`), `client?`, `options?`, `labels?`, `dismissible?` | `update:open`, `picked(PickedFile[])`, `cancelled`, `error(message)` |
| `FileUpload` | `client?`, `parentId?`, `indexed?`, `multiple?`, `accept?`, `disabled?`, `variant?`, `maxSize?`, `showQueue?`, `labels?` | `uploaded(DriveFile)`, `error(message, File)`, `update:busy(boolean)` |

**`DriveClient`** (`createDriveClient(options)`) — the transport contract:
`baseUrl`, `list(folderId, query?, signal?)`, `unindexed(query?, signal?)`,
`breadcrumb(folderId, signal?)`, `file(fileId, signal?)`,
`upload(file, options?)`, `cancelUpload(taskId)`. `baseUrl` defaults to
`${configureIsland().driveBaseUrl}/drive`; pass `/api` for a same-origin
DysonFS master. Options accept the `createApiClient` set (`credentials`,
`headers`, `onUnauthorized`). `upload` sends a presigned PUT, switches to
multipart above 64 MB, and falls back to the proxied form on
`use_proxied_upload`, status 0, 404, 405 or 5xx; progress is 0–100 and an
`AbortSignal` cancels the transfer and best-effort cancels the server task.
The interface is structural, so tests and the catalog pass an in-memory
`DriveClient` without network access.

**`FilePicker`** — native `<dialog>` file/folder browser. `options`:
`view` (`files` default / `folders` / `any`), `multiple` (default `false`),
`mimeTypes`, `kinds`, `extensions`, `startFolderId`, `upload`, `allowUnindexed`
(default `true`), `title`, `description`, `emptyHint`, `pageSize` (100). The
Drive/Uploads source switch is hidden in `folders` view and when
`allowUnindexed` is false. Rows are `role="option"` with `aria-selected`;
ArrowUp/ArrowDown move focus and Enter activates; folders open in place in
`files` view and carry a separate labelled open button in selectable views.
Selection survives navigation; the footer shows the count and the one primary
Select button. Dragging files over the dialog (with `upload: true`) shows a
status overlay and uploads them: Drive tab into the open folder, Uploads tab
as `indexed: false`. Uploaded rows that match the acceptance rules are
auto-selected. `picked` returns `PickedFile[]` (`id`, `name`, `isFolder`,
`mimeType`, `size`, `extension`, `kind`, `parentId`, `createdAt`, `updatedAt`,
`isPublic`, `file`). Emits `cancelled` on close/Escape/backdrop when
`dismissible` is true; `update:open(false)` accompanies every close or pick.

**`FileUpload`** — dropzone (`variant="dropzone"`) or inline trigger
(`variant="button"`). A hidden file input receives `accept` and `multiple`;
drag/drop and the button feed one queue. `accept` rules follow native syntax
(`.png`, `image/*`, exact MIME); `maxSize` is in bytes. Rejections and network
failures become failed rows with a sentence, stably held with the `File` for
retry (validation failures are not retryable). The queue runs two transfers
at a time, shows a `role="progressbar"` meter per row, and offers cancel,
retry, remove and clear-finished controls. `indexed` defaults to true;
`parentId` sends indexed uploads to that folder. `onBeforeUnmount` aborts
active uploads and clears the queue. Exposes its queue state
(`tasks`, `busy`, `enqueue`, `cancel`, `retry`, `remove`, `clearFinished`,
`reset`) for apps that need programmatic control.

**`useFileUploads(options)`** — the headless queue behind `FileUpload`:
`tasks` (`FileUploadTask[]`), `active`, `activeCount`, `busy`,
`overallProgress`, `enqueue(files)`, `cancel(id)`, `retry(id)`, `remove(id)`,
`clearFinished()`, `reset()`. Options: `client` (or getter), `parentId`,
`indexed`, `poolId`, `usage`, `applicationType`, `concurrency` (2), `validate`
(return a sentence to reject), `onUploaded`, `onFailed`.

**Helpers** (`src/lib/driveFiles.ts`): `driveFileMime`, `driveFileSize`,
`driveFileGroup`, `driveFileKind`, `driveFileExtension`, `formatBytes`,
`normalizePickerOptions`, `isFileSelectable`, `pickerAcceptAttribute`,
`driveFileIsPublic`, `toFileAttachment`, `localizedKindLabel`. Labels:
`DEFAULT_FILE_PICKER_LABELS` / `DEFAULT_FILE_UPLOAD_LABELS` (exported) with
`labels` props accepting partial overrides; `formatLabel(template, values)`
substitutes `{name}`, `{folder}`, `{query}`, `{n}`, `{percent}`.

### API client and configuration

**`configureIsland(config)` / `getIslandConfig()`** — module-level fleet
endpoints: `driveBaseUrl` and `stickerBaseUrl`, both defaulting to
`https://api.solian.app`. `configureIsland` merges partial values and returns
a copy; call it once during app bootstrap before rendering media or markdown.
Every Drive/markdown helper reads the active config, so one call per app is
enough.

**`createApiClient(options)`** — builds one client per API mount (one per
deployment, shared across stores and components). Options:

| Option | Default | Behavior |
| --- | --- | --- |
| `baseUrl` | `''` | mount without trailing slash; empty keeps requests same-origin |
| `credentials` | `include` when `baseUrl` is cross-origin, else `same-origin` | fetch credentials mode |
| `snakeToCamel` | `true` | deep-convert response JSON keys; request bodies are sent as given |
| `headers` | absent | `HeadersInit` or a function evaluated per request; caller headers override these (e.g. rotating bearer token) |
| `onUnauthorized` | absent | session hook called on a 401; replace later with `setOnUnauthorized(fn)` or clear with `null` |

Methods: `request<T>(path, init?)` (JSON; a plain `body` is serialized with
`Content-Type: application/json`), `requestForm<T>(path, body, init?)`
(urlencoded `POST`), `requestBlob(path, init?)` (binary) and
`requestPage<T>(path, init?)` (`{ data, count }`; `count` reads `X-Total`,
falling back to the page length). Empty or `204`/`205` responses resolve to
`undefined`.

Failures throw `ApiError`: `status`, `code` (server code or `HTTP_<status>`),
`detail?`, `traceId?`, `errors?`, `meta?`, `useProxiedUpload`, plus
`isUnauthenticated` (`status === 401`) and `hasCode(code)`. A failed fetch
becomes `status: 0` with code `NETWORK_ERROR` (aborts stay `AbortError`). The
message prefers `message`, then `detail`,
`error_description`, `error`, then the status text. On a 401 with a handler,
concurrent failures share one in-flight `onUnauthorized()` call; after it
settles the original request is retried once, and a second 401 throws. The
handler's rejection is swallowed so the retry still runs. Helper functions
`snakeToCamel` and `camelToSnake` traverse only plain objects and arrays, so
`Date`, `Blob` and `FormData` keep their identity.

## 8. CSS class contract

Everything in `theme.css` plus `chrome.css`, `shell.css`, `markdown.css` and
`media.css` is shared; the table names what views should reach for instead of
re-implementing.

| Area | Classes |
| --- | --- |
| Text roles | `.eyebrow`, `.field-label`, `.voice`, `.title`, `.hairline`, `.numeric`, `.mono-id` |
| Surfaces | `.plate`, `.well`, `.card`, `.card-raised`, `.card-tint`, `.modal-box`, `.sheet`, `.dropdown-content`, `.menu`, `.divider` |
| Tiles | `.icon-tile`, `.icon-tile-primary`, `.icon-tile-error`, `.monogram` |
| Tables | `.ledger`, `.table-bleed`, `.scrollbar-none` |
| Fields | `.field`, `.field-box`, `.field-outline`, `.field-legend`, `.field-control`, `.field-md`/`.field-sm`/`.field-xs`, `.field-bare`, `.is-floated`, `.is-invalid`, `.is-disabled`, `.field-label-float`, `.field-hint` (+ `-error`, `-warning`), `.field-suffix`, `.field-action`, `.has-suffix` |
| Raw controls | `.input`, `.select`, `.textarea`, `.checkbox`, `.radio`, `.toggle` |
| Buttons | `.btn`, `.btn-outline`, `.btn-ghost`, `.btn-quiet`, `.btn-square`, `.btn-circle`, `.link-quiet` (plus daisyUI color/size classes) |
| Chips & badges | `.chip`, `.chip-active`, `.chip-count`, `.badge`, `.dot` |
| Notes & alerts | `.note`, `.note-error`, `.note-success`, `.note-warning`, `.note-quiet`, `.alert` |
| Loading & motion | `.skeleton`, `.page-region`, `.step-*`, `.row-*`, `.notice-*`, `.note-in` |
| Chrome (`chrome.css`) | `.app-bar`, `.app-bar-static`, `.is-claimed`, `.brand-lockup`, `.brand-mark`, `.brand-copy`, `.brand-name`, `.brand-tagline`, `.app-nav`, `.nav-tab`, `.nav-tab-active`, `.nav-tab-icon`, `.nav-group`, `.nav-group-chevron`, `.nav-group-drawer`, `.nav-group-drawer-inner`, `.menu-plate`, `.menu-row`, `.menu-row-danger`, `.menu-row-icon`, `.menu-sep`, `.account-trigger`, `.account-avatar`, `.account-menu-list`, `.account-menu-identity`, `.account-menu-name`, `.account-menu-handle`, `.locale-switch`, `.control-select` |
| Shell (`shell.css`) | `.app-shell`, `.app-shell.is-collapsed`, `.app-shell-titlebar`, `.app-shell-body`, `.app-shell-sidebar`, `.app-shell-sidebar.is-open`, `.app-shell-drawer-head`, `.app-shell-drawer-label`, `.app-shell-close`, `.app-shell-sidebar-body`, `.app-shell-sidebar-footer`, `.app-shell-backdrop`, `.app-shell-content`, `.side-nav`, `.side-nav-list`, `.side-nav-item`, `.side-nav-item.is-active`, `.side-nav-icon`, `.side-nav-label`, `.side-nav-footer`, `.side-nav.is-collapsed` |
| Markdown (`markdown.css`) | `.markdown`, `.markdown-compact`, `.mention-chip`, `.highlight`, `.spoiler`, `.spoiler.revealed`, `.sticker-img` (`data-sticker-size`, `data-standalone`) |
| Media (`media.css`) | `.file-image`, `.file-image-img`, `.file-image-skeleton`, `.is-loaded`, `.attachment-item`, `.attachment-item-contain`, `.attachment-fallback`, `.attachment-fallback-name`, `.attachment-media`, `.attachment-video-overlay`, `.attachment-video-name`, `.attachment-play`, `.attachment-collection--flush`, `.single-attachment`, `.multi-attachment`, `.attachment-scroll`, `.attachment-counter`, `.attachment-arrow`, `.attachment-arrow-prev`, `.attachment-arrow-next`, `.lightbox`, `.lightbox.is-closing`, `.lightbox-stage`, `.lightbox-image`, `.lightbox-image.is-zoomed`, `.lightbox-video`, `.lightbox-audio`, `.lightbox-audio-name`, `.lightbox-file`, `.lightbox-failed`, `.lightbox-spinner`, `.lightbox-bar`, `.lightbox-count`, `.lightbox-actions`, `.lightbox-btn`, `.lightbox-step`, `.lightbox-step-prev`, `.lightbox-step-next`, `.lightbox-caption` |

Surface tone is the separator: the page sits on `base-100`; regions on the
sheet are `base-200`/`base-200/50` panels or `raised` sheets; rows, tiles and
selected fills take `base-300` tints or the brand tint. Do not introduce a
new hue.

## 9. Writing and voice

Write from the reader's side of the screen. Name what a control does, keep
the same verb through the flow, and state outcomes plainly.

- Sentence case in English; full-width punctuation in Chinese sentences. No
  trailing punctuation on labels, buttons or tabs.
- Errors say what happened and what to do next; they do not apologize.
- Empty states invite the next action.
- Do not expose implementation details: "signed out", not "cookies cleared";
  "verification code", not "token"; "this browser", not "this session's JWT".
- The label and the resulting toast share one verb: "Publish" →
  "Published". Never "Submit" → "Success!".
- Keep both locale catalogs in identical key shapes; switching language
  returns the reader to the same screen and state.

| Write | Instead of |
| --- | --- |
| Sign in to publish | No AuthToken cookie |
| Publish it, then confirm "Published" | Submit, then "Success!" |
| No releases yet. Publish a version to make it available. | Oops! Nothing to show. |
| Verification code | OTP token |
| This browser | This session's JWT |

Terminology (en / zh-CN): account 账号, sign in 登录, sign out 退出登录,
session 会话, passkey 通行密钥, verification code 验证码, elevated 已提权.

## 10. Accessibility floor

- Focus is always visible: a 2 px `primary` outline with 2 px offset; fields
  use an inset ring so the layout never moves.
- Every icon-only control carries `aria-label` and `title`; decorative glyphs
  are `aria-hidden`.
- Route tabs use `aria-current="page"`, local tab switches `aria-pressed`;
  dialogs use native `<dialog>` / `aria-modal` and a labelled title.
- Tables use `scope="col"` and a hidden name for the action column; wide
  ledgers scroll horizontally before columns squeeze.
- `faint` text is the 11 px floor and meets 4.5:1 on `base-300` in both
  themes. Semantic text sits on a tint of its own hue.
- `prefers-reduced-motion: reduce` collapses all animation and transitions.
- Row actions are at least 24 px tall and spaced inside a 26 px control.
- Every layout works from 360 px wide without horizontal page scroll.
- **Landmarks:** `AppBar` renders `<header>`, `AppBarNav` and `SideNav` render
  `<nav>`, `AppShell` renders `<main class="app-shell-content">`, and
  `PageFooter` renders `<footer>`. Keep one `<main>` per page; content pages
  that do not use `AppShell` supply their own. `AppBar` slot content is not a
  landmark of its own; pass labelled navigation through `AppBarNav` or a
  labelled `<nav>`.
- **AppShell drawer:** the sidebar is `role="dialog"` with `aria-modal="true"`
  and `aria-label="Sidebar"`; the close button and backdrop both carry "Close
  sidebar". The shell closes on Escape, locks body scroll while open and
  restores the previous overflow on close/unmount. It does not trap focus
  itself; the drawer's close control is the first target in the drawer head,
  and apps embedding other focusable controls in the drawer should keep focus
  inside while it is open and return it to the trigger on close.
- **SideNav and AppBarNav:** the current entry gets `aria-current="page"` in
  addition to its fill class; absent `to`, rows are `<button type="button">`.
  When the rail is collapsed, each row keeps its name through `aria-label` and
  `title`; labels stay in the DOM with `v-show` so the name is not lost.
- **AccountMenu:** the trigger has `aria-haspopup="menu"`,
  `aria-expanded`, and `title`/`aria-label` of the account name; the list is
  `role="menu"` with `menuitem` rows and a `separator`; Escape and outside
  click close it. The avatar is decorative (`alt=""`) because the summary
  carries the name; the fallback `UserAvatar` does the same.
- **ThemeToggle / LocaleSwitch:** `ThemeToggle` sets `aria-pressed` for dark
  and labels the next action; `LocaleSwitch` has a visually hidden label and
  keeps the native select. Do not replace either with an icon-only div.
- **Spoilers and markdown:** `MarkdownContent` renders raw HTML off; spoilers
  are `role="button" tabindex="0" aria-expanded`, toggled by click, Enter or
  Space through one document-level listener installed by the spoiler plugin.
  The plugin escapes spoiler content and the `<img>` alt for stickers. Do not
  re-enable `html: true` for user content.
- **Images and lightbox:** `FileImage` and `MediaThumb` take an `alt`;
  decorative art passes `alt=""`, content images pass the file name (as
  `AttachmentItem` does). `Lightbox` is a native `<dialog aria-modal="true"
  aria-label="Media viewer">` with a live `n / total` counter, labelled
  previous/next/download/zoom/close buttons, ArrowLeft/ArrowRight/ Escape
  handling, backdrop click to dismiss and scroll lock on document and body.
  The filename caption is `aria-hidden` because it repeats the image alt. The
  closing animation honors `prefers-reduced-motion: reduce`.
- **File picker and uploader:** `FilePicker` uses a native
  `<dialog aria-modal="true">` with an accessible heading and Escape/backdrop
  dismissal (when `dismissible`); rows form a single-select or multi-select
  `role="listbox"` with `aria-selected`, arrow-key focus movement and Enter
  activation. Folder rows stay focusable in files view and open on activation;
  the separate open button names the folder it opens. The drag/upload overlay
  is `role="status" aria-live="polite"`. `FileUpload` pairs a real `<button>`
  with a visually hidden file input (never a styled div as the only control),
  reports progress with `role="progressbar"` and `aria-valuenow`, and names
  every icon action with the file name and action ("Cancel upload of …",
  "Upload … again"). Both respect `prefers-reduced-motion`; the native dialog
  returns focus to its trigger on close.
- **Decorative marks:** `BrandLockup`'s mark box, `AppMark`/`UserAvatar`
  glyphs and attachment/video play overlays are `aria-hidden`; the wordmark or
  adjacent name is the accessible label.

## 11. Adoption and migration

### 11.1 Distribution constraint

Each service's Dockerfile builds the SPA from a module-scoped context
(`internal/stargate`, `internal/filesystem`, `internal/express`,
`internal/elecpostal`; Valve builds from its repo root). A `file:` dependency
that points outside that context works locally but fails image builds and
frozen-lockfile installs in CI. Choose one of:

1. **GitHub Packages (chosen):** the package is published to
   `https://npm.pkg.github.com` under `@solsynth/island-ui` by
   `.github/workflows/publish.yml` on every `v*` tag, using `GITHUB_TOKEN`
   (no local publish token). Add the scoped registry and a read token to the
   project `.npmrc` (token from a machine-level secret or environment
   substitution, never committed):

   ```ini
   @solsynth:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

   Then depend on an exact version (`"@solsynth/island-ui": "0.3.4"`) and
   refresh the lockfile. Install tokens need `read:packages`. No build scripts
   run on install. `ghcr.io` is an OCI registry, not an npm registry; this
   library cannot be installed from it.
2. **GitHub Release tarball (credential-free fallback):** every `v*` tag
   attaches `solsynth-island-ui-<version>.tgz` to its GitHub Release. Download
   it with plain HTTPS and install it directly or vendor it under the
   consuming app's `web/vendor/` directory for Docker contexts:

   ```
   https://github.com/Solsynth/IslandUI/releases/download/v0.3.4/solsynth-island-ui-0.3.4.tgz
   ```

   `dist/` is generated by `prepack` and ignored by Git; never install from a
   Git tag because there is no committed build output. Use this path when a
   Docker build must stay credential-free.
3. **Vendored tarball (air-gapped bridge):** commit the downloaded release
   tarball under `web/vendor/` and depend on
   `file:./vendor/solsynth-island-ui-x.y.z.tgz`. It stays inside the Docker
   context and works with `bun install --frozen-lockfile`.

Do not commit sibling-repo paths (`file:../IslandUI`). For local iteration,
`bun link` / a temporarily linked path is fine as long as it is never
committed.

### 11.2 Migration steps (any console)

1. Add the package dependency (pinned registry version, or the GitHub Release
   tarball) and update the lockfile (`bun install`).
2. In `src/assets/main.css`, replace the shared prefix — daisyUI theme
   plugins, `@theme`, base layer, and the shared component classes — with
   `@import "@solsynth/island-ui/styles.css";`. Keep font imports in `main.ts` and
   app-specific CSS below the import. Remove the old per-app theme plugin
   blocks and duplicate `.field*`, `.ledger`, `.btn*`, `.chip`, `.note*`,
   `.skeleton` rules.
3. In `src/lib/prefs.ts` (and `index.html` theme boot code), map stored
   light/dark values to `THEME_NAMES` from `@solsynth/island-ui`; keep the app's
   storage key. Delete app-prefixed theme names.
4. Switch imports of duplicated components to `@solsynth/island-ui`, adapt props and
   delete the local files. Do this one component family at a time:
   - `TextField` — same API as the Stargate/portal copy; FloatLand's copy is
     the canonical markup. `@/components/TextField.vue` → `TextField`.
   - `ConsolePanel` — keep `title`, `note`, `flush`; `description`, `icon`,
     `tone` also exist. Panel captions become 11 px uppercase tracked labels.
   - `PageHeader`, `EmptyState`, `IconButton`, `TabBox` — drop-in except the
     `Tab` type becomes `ConsoleTab` and the tabs/tab-rails CSS moves out.
   - `ConfirmAction` — replace `t('common.cancel')` usage with `cancelLabel`
     / `workingLabel` props if the app localizes them.
   - `StatusNotice` — now presentational. In `App.vue` pass
     `:items="notice.items"` and `@dismiss="notice.dismiss"` (adapt to the
     store's method names), plus `dismiss-label`.
   - `CopyButton` — pass localized `label` / `copiedLabel` instead of relying
     on internal keys.
   - `LoadingSkeleton` — replace the `skullet`-backed or local copy; the CSS
     `.skeleton` lives in the shared stylesheet.
   - `AppMark` / `AccountAvatar` / `UserAvatar` — compute `src` with the
     app's existing media helper and pass `src`, `name`, and the new
     `shape`/`size` props; delete the local copies.
 5. Replace iframe pickers and ad-hoc uploads with the native
    `FilePicker`/`FileUpload` (§11.6): remove `snfs-picker` script loading,
    postMessage/grants and copied upload code.
 6. Keep app-owned CSS and components: charts (`StatTile`, `ActivityBars`,
    `StatSparkline`, portal `DataTable`/`DataValue`), ticket components,
    Express `ledger-stack`/`ledger-cards`/`.row-list`, SnFS explorer (`.seg`,
    `.row-tile`, `.menu-trigger`, `.menu-choice`, column and volume views),
    Elecpostal mail panes, and FloatLand feed layout and app-specific
    components. The shared chrome, shell, markdown, media and files layers
    replace local duplicates when the app adopts them per §11.5 and §11.6.
 7. Run the app's type-check, unit tests and production build; inspect both
    themes and a 360–390 px viewport. Update any component tests that imported
    the deleted local files (move behavioural assertions to the shared
    package's tests or test the app wrapper instead).

### 11.3 Project map

| Project | Theme change | Replace (delete local files) | Keep app-owned |
| --- | --- | --- | --- |
| `LightHouse/internal/stargate/web` | `stargate*` → `THEME_NAMES` | TextField, ConsolePanel, PageHeader, TabBox + `tab.ts`, StatusNotice, EmptyState, IconButton, CopyButton, ConfirmAction, AppMark, AccountAvatar, LoadingSkeleton; optionally local header/nav/footer → `AppBar`/`AppBarNav`/`AccountMenu`/`PageFooter` (§11.5) | Centered sheet and elevation, captcha/QR/provider marks, admin charts, tickets, wallet; notice store deadlines |
| `Portal` (extracted from `LightHouse/internal/stargate/portal`) | Adopted `stargate*` → `THEME_NAMES` | Shared console parts, chrome (`AppBar` + `AccountMenu` + `PageFooter`), native `FilePicker`; local copies deleted | AdminRail, moderation pages, charts (`ActivityBars`, `StatSparkline`, `StatTile`), data (`DataTable`, `DataValue`, `DataBlock`), tickets |
| `LightHouse/internal/filesystem/web` | `snfs*` → `THEME_NAMES` (ramp shifts to the shared one) | TextField, ConsolePanel, EmptyState, IconButton, CopyButton, AccountAvatar | App shell/sidebar, file views (table/grid/column/waterfall), preview components, picker embed/SDK, volume instrument, `.seg`/menu classes, `.brand-mark` asset |
| `LightBeam/internal/express/web` | `express*` → `THEME_NAMES` | TextField, ConsolePanel, PageHeader, TabBox, StatusNotice, IconButton, CopyButton, ConfirmAction, AppMark, LoadingSkeleton; top bar/sidebar → `AppShell`/`SideNav`/`AppBar` (§11.5) | `ledger-stack`/`ledger-cards`/`.row-list`, release/artifact panels, MediaThumb/ArtworkPanel, view transitions, portal views, marketplace CSS |
| `LightBeam/internal/valve/web` | `valve*` → `THEME_NAMES` | TextField, ConsolePanel, PageHeader, TabBox, StatusNotice, EmptyState, IconButton, CopyButton, ConfirmAction, AccountAvatar | Workspace shell/views, workspace mark (switch to `AppMark`), billing CSS, i18n-free copy updates |
| `LightBeam/internal/elecpostal/web` | `elecpostal*` → `THEME_NAMES` | LoadingSkeleton; move `NoticeToast` to `StatusNotice`; replace dialog/confirm primitives where they duplicate `ConfirmAction` | Mail shell/rail/pane/list/message/compose CSS, `transitions.css`, compose/settings/shortcut sheets, DOMPurify body rendering |
| `FloatLand` | Already `console*`; switch `useTheme` to `THEME_NAMES` and keep the boot script | `app/components/console/*` (TextField, ConsolePanel, PageHeader, TabBox, ConfirmAction, IconButton, LoadingSkeleton, UserAvatar); markdown/attachment/lightbox/renderer → `MarkdownContent`/`AttachmentGrid`/`Lightbox` (§11.5) | Feed layout, appearance of post cards, file picker pieces, `useTheme`, OG image, app-specific `shared/` components |

Route tabs in `FloatLand` must pass `:link-component="NuxtLink"` to `TabBox`
(or rely on the global `RouterLink` registration if the app has it); the
other consumers use vue-router and need no change.

### 11.4 Suggested rollout

1. Push tag `v0.3.4` to GitHub; the `Publish` Actions workflow tests, publishes
   to GitHub Packages, attaches the release tarball and verifies the registry
   install (or vendor that tarball into the first app as a bridge).
2. **Stargate web** next: the extracted `Portal` is the completed
   reference adoption (shared styles, chrome, native FilePicker and notice
   store); bring Stargate web to the same set and verify both themes, admin
   pages and the sign-in flows.
3. **Express**, the largest divergence (release console + developer portal),
   then **Elecpostal**, **Valve** and **SnFS**. SnFS intentionally gets the
   shared ramp and field sizes; review its file explorer at both viewports.
4. **FloatLand** last: its theme already matches; migrate the eight
   `components/console` files, pass `NuxtLink` to `TabBox`, then swap the
   markdown and attachment stack for the shared components (§11.5).
5. Replace iframe pickers and ad-hoc uploads with the native
   `FilePicker`/`FileUpload` (§11.6): remove `snfs-picker` script loading,
   postMessage plumbing, grant fetches and copied upload code.
6. After each app is green, delete its local duplicate files in the same
   commit as the import switch; do not leave re-export shims.

### 11.5 Adopting the v0.2.0 layers

The new styles and helpers ship inside the package: `markdown-it ^14` and
`@unlazy/vue ^3` are runtime dependencies installed with
`@solsynth/island-ui`, not app-installed peers. Importing `styles.css` already
loads `chrome.css`, `shell.css`, `markdown.css` and `media.css`. Call
`configureIsland({ driveBaseUrl, stickerBaseUrl })` once during bootstrap
before rendering media or markdown. Each app adopts only the layers it uses;
a console with no reader surfaces can skip the markdown and media components.

**Express-style app → `AppShell` + `SideNav` + `AppBar`.** Replace the local
top bar and sidebar markup with the shell: put the header in the `titlebar`
slot, the existing sidebar navigation in `sidebar` (as `SideNavItem[]` with
route `to` values and icons), and the route view in the default slot. Drive
the shell with `v-model:sidebar-open` (mobile hamburger) and
`v-model:collapsed` (rail toggle); `AppShell` owns the drawer dialog, Escape,
backdrop and scroll lock, and `SideNav` reacts to the collapsed state through
`SHELL_COLLAPSED_KEY`. Put `BrandLockup` and shell controls in `AppBar` slots
(`start` / default / `actions`), with `claimed="always"` on the console
titlebar. Keep app-owned screen CSS and content components (ledger stacking,
artifact panels, workspace views); delete the old shell CSS once the markup
matches. Routes outside the shell (sign-in, device consent) keep a plain
`AppBar` and `PageFooter`.

**Stargate-style app → `AppBar` + `AppBarNav` + `AccountMenu` +
`PageFooter`.** Replace the local header with `AppBar`: `BrandLockup` in
`start`, `AppBarNavItem[]` in the default slot (route `to`, icons, `active`
from the router or a local key), and `AccountMenu` in `actions`. Pass
`account` from the session store (`name`, `handle`, `avatar`) and `items`
for profile/developer destinations; wire `@signout` to the store's sign-out
call, and `signInUrl` to the sign-in route for the signed-out state. Put
`LocaleSwitch` and `ThemeToggle` in `PageFooter`'s `links` slot; remove the
duplicated header/footer markup and local avatar menu. Keep the centered
opaque sheet, `ConsolePanel` regions and `PageHeader`; the app bar stays
compact and flat (`claimed="always"` or `sticky`), never a sidebar.

**FloatLand-style app → markdown pipeline and media components.** Replace the
local markdown renderer/utilities with `MarkdownContent` (the shared
`markdown-it` pipeline, `html: false`, mention/sticker/highlight/spoiler/
solian/postEmbed plugins), using `embedPosts` and a `postEmbed` component on
full post pages only. Replace local image/attachment components with
`FileImage`, `MediaThumb`, `AttachmentItem` and `AttachmentGrid`, and mount
one `<Lightbox />` per page; the shared `useLightbox()` store lets feed cards
and the viewer agree on the current file. Point `configureIsland` at the
fleet drive and sticker origins. Remove local markdown CSS and attachment CSS
in favour of `.markdown` / `.markdown-compact` and the media classes; keep
feed layout, card composition and `shared/` app-specific components. Do not
re-enable raw HTML to preserve legacy content; fix or sanitize the source.

**API clients → `createApiClient`.** Replace each app's fetch wrapper with one
client per API mount: `createApiClient({ baseUrl, credentials, snakeToCamel,
onUnauthorized })`. Wire `onUnauthorized` to the session store's refresh (or
redirect) routine and call `setOnUnauthorized()` later if the hook changes;
the client collapses a burst of 401s into one hook call and retries each
refused request once. Use `request` for JSON, `requestForm` for urlencoded
POSTs, `requestBlob` for downloads and `requestPage` for `X-Total` lists.
Switch error handling to `ApiError` (`status`, `code`, `detail`, `errors`,
`meta`, `useProxiedUpload`, `isUnauthenticated`, `hasCode`) and drop local
error-shape parsing; keep app-specific URL helpers beside the client and
resolve Drive file ids through `getFileUrl` / `resolveFileUrl`. Call
`configureIsland` with the app's drive/sticker deployment before mounting the
app.

### 11.6 Replacing the picker iframe (v0.3.0)

`FilePicker` and `FileUpload` replace `snfs-picker.js`, the `/picker` frame,
the grant endpoints and every hand-rolled upload helper for first-party apps.

1. Add `import { createDriveClient } from '@solsynth/island-ui'` and create one
   client beside the API client:

   ```ts
   configureIsland({ driveBaseUrl, stickerBaseUrl })
   export const drive = createDriveClient()
   ```

   The default mount is `${driveBaseUrl}/drive`. If the deployment serves the
   drive on the app's own `/api`, pass `baseUrl: '/api'`. If requests use a
   bearer token instead of the `.solian.app` cookie, pass a `headers` function
   returning the `Authorization: Bearer …` header; the upload proxy path reads
   the same headers and credentials mode.
2. Replace the call site that opened `openSnfsPicker(...)` / `pickArtwork(...)`
   / `pickFiles(...)` with a `FilePicker` ref:

   ```vue
   <button type="button" class="btn btn-primary btn-sm" @click="pickerOpen = true">
     Choose cover
   </button>
   <FilePicker
     v-model:open="pickerOpen"
     :client="drive"
     :options="{ view: 'files', multiple: false, mimeTypes: ['image/*'], upload: true }"
     :labels="pickerLabels"
     @picked="applyPicked"
   />
   ```

   `applyPicked(files: PickedFile[])` keeps each `id` and the fields the app
   stores; `toFileAttachment(files[0])` bridges to `FileImage`/`AttachmentGrid`.
   For LightBeam's artwork panel, check `file.isPublic` and surface the same
   refusal message as before; a private file still needs sharing before it is
   stored.
3. Replace upload buttons/forms with `FileUpload` (dropzone in a panel,
   `variant="button"` in a toolbar), bind `parentId` to the destination folder
   and set `indexed` false only for one-off attachment uploads. Bind
   `@uploaded` to append the returned `DriveFile`; remove local XHR/FormData
   upload code and `FileReader` proofing.
4. Delete the now-unused iframe plumbing in each app: the dynamic
   `snfs-picker.js` loader, `postMessage` listeners, picker grant/token/code
   requests, `PickerFile` wire types, `SNFS_ORIGIN`/`PICKER_FRAME_URL` constants
   and the app's local picker override. Keep the SnFS drive's own `/picker`
   page only for external third-party embeds until they migrate; first-party
   apps no longer reference it.
5. Cover the change with the app's existing tests and a narrow-viewport check.
   `FilePicker` is covered by the shared package tests for browsing, filters,
   selection persistence, uploads and cancel; app tests assert how the emitted
   `PickedFile` maps into the app's stored reference.
6. Keep `configureIsland` once at boot. Do not create a new `DriveClient` per
   click; one per deployment shares headers, credentials and unauthorized
   handling.

## 12. Governance

- **Tokens and classes** live in `src/styles/theme.css` and the layer files
  `chrome.css`, `shell.css`, `markdown.css`, `media.css`, `files.css` (and
  `index.css` for the Tailwind/daisyUI wiring). A new color, radius, easing or
  semantic role is
  proposed there first, with its values in both themes. Shared API, config,
  file, lightbox and markdown helpers live in `src/lib/` and are exported from
  `src/index.ts`.
- **Components** live in `src/components/`, are presentational, take
  localized strings as props, and must be shown in `catalog/` with their
  states. Interaction, focus, Escape handling, loading and error states all
  belong in the catalog specimen.
- **Tests**: new behaviour in a component adds a case under
  `src/__tests__/`; run `bun run check` before opening a PR.
- **Docs**: a changed prop, class contract or design rule updates this file
  and the component table in `README.md`.
- **Versioning**: additive components/props are minor; visual or API changes
  that require app edits are minor or major per semver and are noted in the
  adopting app's lockfile bump.
- **Reviews**: check the `catalog/` before and after; a screen that breaks a
  rule in §20 of the catalog (the "Before a pull request" checklist) is a
  proposal for a shared change, not a local exception.

## 13. Reference map

| Concern | Where |
| --- | --- |
| Themes, tokens, base chrome, component classes | `src/styles/theme.css` |
| Chrome classes (app bar, nav, brand, account, theme/locale) | `src/styles/chrome.css` |
| Shell classes (app shell, sidebar, drawer, side nav) | `src/styles/shell.css` |
| Markdown reading surface and custom elements | `src/styles/markdown.css` |
| Attachment, file image and lightbox classes | `src/styles/media.css` |
| File picker and upload classes | `src/styles/files.css` |
| Complete stylesheet entry for apps | `src/styles/index.css` |
| Components and package entry | `src/components/`, `src/index.ts` |
| Shared console prop types and theme contract | `src/types.ts` |
| Chrome, shell and media contracts | `src/types/chrome.ts`, `src/types/shell.ts`, `src/types/media.ts` |
| API client, fleet config and URL helpers | `src/lib/api.ts`, `src/lib/config.ts`, `src/lib/files.ts` |
| Drive client, picker browser and upload queue | `src/lib/drive.ts`, `src/lib/driveFiles.ts`, `src/lib/picker.ts`, `src/lib/upload.ts` |
| Markdown pipeline and plugins | `src/lib/markdown/` |
| Lightbox store | `src/lib/lightbox.ts` |
| Package docs and component tables | `README.md` |
| Live catalog and interaction proof | `catalog/` (Foundations, Chrome, Layout, Components, Markdown, Media, Files, Rules) |
| Stargate principles, flows and shells | `LightHouse/internal/stargate/docs/design-system.md` |
| SnFS explorer and picker rules | `LightHouse/internal/filesystem/web/docs/design-system.md` |
| Express release console rules | `LightBeam/internal/express/docs/DESIGN_SYSTEM.md` |
| FloatLand console practice (ramp and classes) | `FloatLand/app/assets/css/main.css`, `FloatLand/app/components/console/` |
| FloatLand attachment stack and lightbox | `FloatLand/app/components/` (attachment and lightbox components) |
| FloatLand markdown utilities | FloatLand shared markdown renderer/plugins (ported into `src/lib/markdown/`) |
