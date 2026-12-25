import { describe, expect, it } from 'vitest'
import { createApp } from 'vue'

import IslandUi, { components, THEME_NAMES } from '../index'

describe('@solsynth/island-ui entry', () => {
  it('maps the theme choices to stylesheet theme names', () => {
    expect(THEME_NAMES).toEqual({ light: 'console-light', dark: 'console' })
  })

  it('registers the whole set under stable global names', () => {
    expect(Object.keys(components)).toHaveLength(29)
    const app = createApp({ template: '<div />' })
    app.use(IslandUi)
    expect(app.component('UiTextField')).toBe(components.UiTextField)
    expect(app.component('UiTabBox')).toBe(components.UiTabBox)
    expect(app.component('UiConsolePanel')).toBe(components.UiConsolePanel)
    expect(app.component('UiAppBar')).toBe(components.UiAppBar)
    expect(app.component('UiAppShell')).toBe(components.UiAppShell)
    expect(app.component('UiMarkdownContent')).toBe(components.UiMarkdownContent)
    expect(app.component('UiAttachmentGrid')).toBe(components.UiAttachmentGrid)
    expect(app.component('UiFilePicker')).toBe(components.UiFilePicker)
    expect(app.component('UiFileUpload')).toBe(components.UiFileUpload)
  })
})
