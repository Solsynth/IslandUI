// @carbon/icons-vue publishes runtime components without TypeScript
// declarations. Only the glyphs the shared components import need typing.
declare module '@carbon/icons-vue' {
  import type { DefineComponent } from 'vue'

  export const Catalog16: DefineComponent
  export const Checkmark16: DefineComponent
  export const Close16: DefineComponent
  export const Copy16: DefineComponent
  export const Document16: DefineComponent
  export const Folder16: DefineComponent
  export const HelpDesk16: DefineComponent
  export const Menu16: DefineComponent
  export const Moon16: DefineComponent
  export const Plug16: DefineComponent
  export const Renew16: DefineComponent
  export const Search16: DefineComponent
  export const SettingsAdjust16: DefineComponent
  export const Share16: DefineComponent
  export const SidePanelClose16: DefineComponent
  export const SidePanelOpen16: DefineComponent
  export const Sun16: DefineComponent
  export const TrashCan16: DefineComponent
  export const User16: DefineComponent
  export const View16: DefineComponent
  export const WarningAlt16: DefineComponent
}
