import { reactive, readonly } from 'vue'

import type { FileAttachment } from '../types/media'

interface LightboxState {
  isOpen: boolean
  attachments: FileAttachment[]
  currentIndex: number
}

const state = reactive<LightboxState>({
  isOpen: false,
  attachments: [],
  currentIndex: 0,
})

/**
 * App-wide lightbox state. One store per page: `open()` replaces the media
 * list and jumps to `index`, `setCurrentIndex()` steps within it, and `close()`
 * hides the viewer while keeping the list so a closing animation can still
 * paint its current slide.
 */
export function useLightbox() {
  function open(attachments: FileAttachment[], index = 0) {
    state.attachments = attachments
    state.currentIndex = Math.max(0, Math.min(index, Math.max(0, attachments.length - 1)))
    state.isOpen = attachments.length > 0
  }

  function close() {
    state.isOpen = false
  }

  function setCurrentIndex(index: number) {
    if (index >= 0 && index < state.attachments.length) {
      state.currentIndex = index
    }
  }

  return {
    state: readonly(state),
    open,
    close,
    setCurrentIndex,
  }
}
