import type { App, Plugin } from 'vue'

import AccountMenu from './components/AccountMenu.vue'
import AppBar from './components/AppBar.vue'
import AppBarNav from './components/AppBarNav.vue'
import AppMark from './components/AppMark.vue'
import AppShell from './components/AppShell.vue'
import AttachmentGrid from './components/AttachmentGrid.vue'
import AttachmentItem from './components/AttachmentItem.vue'
import BrandLockup from './components/BrandLockup.vue'
import ConfirmAction from './components/ConfirmAction.vue'
import ConsolePanel from './components/ConsolePanel.vue'
import CopyButton from './components/CopyButton.vue'
import EmptyState from './components/EmptyState.vue'
import FileImage from './components/FileImage.vue'
import IconButton from './components/IconButton.vue'
import Lightbox from './components/Lightbox.vue'
import LoadingSkeleton from './components/LoadingSkeleton.vue'
import LocaleSwitch from './components/LocaleSwitch.vue'
import MarkdownContent from './components/MarkdownContent.vue'
import MediaThumb from './components/MediaThumb.vue'
import PageFooter from './components/PageFooter.vue'
import PageHeader from './components/PageHeader.vue'
import SideNav from './components/SideNav.vue'
import StatusNotice from './components/StatusNotice.vue'
import TabBox from './components/TabBox.vue'
import TextField from './components/TextField.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import UserAvatar from './components/UserAvatar.vue'

export {
  AccountMenu,
  AppBar,
  AppBarNav,
  AppMark,
  AppShell,
  AttachmentGrid,
  AttachmentItem,
  BrandLockup,
  ConfirmAction,
  ConsolePanel,
  CopyButton,
  EmptyState,
  FileImage,
  IconButton,
  Lightbox,
  LoadingSkeleton,
  LocaleSwitch,
  MarkdownContent,
  MediaThumb,
  PageFooter,
  PageHeader,
  SideNav,
  StatusNotice,
  TabBox,
  TextField,
  ThemeToggle,
  UserAvatar,
}

export { THEME_NAMES } from './types'
export type { ConsoleTab, NoticeItem, ThemeName } from './types'
export { SHELL_COLLAPSED_KEY } from './types/shell'
export type { SideNavItem } from './types/shell'
export type {
  AccountIdentity,
  AccountMenuItem,
  AccountMenuProps,
  AppBarClaimed,
  AppBarNavItem,
  AppBarNavProps,
  AppBarProps,
  BrandLockupProps,
  LocaleOption,
  LocaleSwitchProps,
  PageFooterProps,
  ThemeChoice,
  ThemeToggleProps,
} from './types/chrome'
export type { FileAttachment, FileKind } from './types/media'

export { configureIsland, getIslandConfig } from './lib/config'
export type { IslandConfig } from './lib/config'
export {
  ApiError,
  camelToSnake,
  createApiClient,
  snakeToCamel,
} from './lib/api'
export type {
  ApiClient,
  ApiClientOptions,
  ApiErrorInit,
  ApiPage,
  ApiRequestInit,
} from './lib/api'
export {
  renderMarkdown,
  renderMarkdownSegments,
} from './lib/markdown'
export type { MarkdownRenderOptions, MarkdownSegment } from './lib/markdown'
export {
  getAspectRatio,
  getBlurhash,
  getFileKind,
  getFileUrl,
  resolveFileUrl,
} from './lib/files'
export { useLightbox } from './lib/lightbox'

/** Every component the default export registers, keyed by its global name. */
export const components = {
  UiAccountMenu: AccountMenu,
  UiAppBar: AppBar,
  UiAppBarNav: AppBarNav,
  UiAppMark: AppMark,
  UiAppShell: AppShell,
  UiAttachmentGrid: AttachmentGrid,
  UiAttachmentItem: AttachmentItem,
  UiBrandLockup: BrandLockup,
  UiConfirmAction: ConfirmAction,
  UiConsolePanel: ConsolePanel,
  UiCopyButton: CopyButton,
  UiEmptyState: EmptyState,
  UiFileImage: FileImage,
  UiIconButton: IconButton,
  UiLightbox: Lightbox,
  UiLoadingSkeleton: LoadingSkeleton,
  UiLocaleSwitch: LocaleSwitch,
  UiMarkdownContent: MarkdownContent,
  UiMediaThumb: MediaThumb,
  UiPageFooter: PageFooter,
  UiPageHeader: PageHeader,
  UiSideNav: SideNav,
  UiStatusNotice: StatusNotice,
  UiTabBox: TabBox,
  UiTextField: TextField,
  UiThemeToggle: ThemeToggle,
  UiUserAvatar: UserAvatar,
} as const

/**
 * Optional global registration: `app.use(IslandUi)`. Explicit imports are
 * preferred; the plugin exists for prototypes and the catalog.
 */
const IslandUi: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component)
    }
  },
}

export default IslandUi
