/**
 * Browsing state for one `FilePicker` surface.
 *
 * This is not a global drive store: a picker may be open beside a file
 * manager, and it must not move that page's folder, filters, or selection.
 * Each mount gets its own instance, so two pickers on one page stay
 * independent.
 *
 * Two sources share the state: the indexed drive tree and the account's flat
 * unindexed uploads. Visited folder pages are cached briefly so walking back
 * up a trail paints from memory while a fresh copy revalidates.
 */

import { computed, ref } from 'vue'

import type { DriveClient, DriveFile } from '../types/drive'
import type { FilePickerSource, ResolvedFilePickerOptions } from '../types/picker'
import { pickerFolderFilter } from './driveFiles'

export interface PickerCrumb {
  id: string | null
  name: string
}

interface CachedPage {
  items: DriveFile[]
  total: number
  at: number
}

export interface UseFilePickerBrowserOptions {
  /** Client or getter; a getter lets a parent swap the transport in place. */
  client: DriveClient | (() => DriveClient)
  /** Normalized options or getter, so a reopened picker sees newer rules. */
  options: ResolvedFilePickerOptions | (() => ResolvedFilePickerOptions)
  /** Label for the drive root crumb, localized by the caller. */
  rootLabel?: () => string
  /** Maps a caught request failure to a sentence the picker can show. */
  describeError?: (caught: unknown) => string
  /** Load the start folder immediately; pass false for closed dialogs. Defaults to true. */
  immediate?: boolean
}

const PAGE_SIZE = 100
const CACHE_LIMIT = 24
const CACHE_TTL = 5_000
const SEARCH_DEBOUNCE_MS = 240

export function useFilePickerBrowser(input: UseFilePickerBrowserOptions) {
  const client = () =>
    typeof input.client === 'function' ? input.client() : input.client
  const options = () =>
    typeof input.options === 'function' ? input.options() : input.options
  const rootLabel = () => input.rootLabel?.() ?? 'My Drive'
  const describeError = (caught: unknown) => {
    if (input.describeError) return input.describeError(caught)
    return caught instanceof Error ? caught.message : 'The drive did not answer.'
  }

  const source = ref<FilePickerSource>('drive')
  const folderId = ref<string | null>(options().startFolderId)
  const crumbs = ref<PickerCrumb[]>([{ id: null, name: rootLabel() }])
  const items = ref<DriveFile[]>([])
  const total = ref(0)
  const loading = ref(false)
  const loadingMore = ref(false)
  const error = ref('')
  const query = ref('')

  let driveFolder = folderId.value
  let driveCrumbs = crumbs.value
  let loadSeq = 0
  let searchTimer: number | undefined

  const cache = new Map<string, CachedPage>()
  const cacheLoads = new Map<string, Promise<CachedPage>>()
  let cacheGeneration = 0

  const hasMore = computed(() => items.value.length < total.value)
  const isEmpty = computed(() => !loading.value && !error.value && items.value.length === 0)

  /** Empty searches are not cached: every term is its own short-lived answer. */
  function cacheKey(): string | null {
    if (query.value.trim()) return null
    const folder = source.value === 'drive' ? (folderId.value ?? '') : ''
    return `${source.value}:${folder}:${options().view}`
  }

  function remember(key: string, page: CachedPage) {
    cache.delete(key)
    cache.set(key, page)
    while (cache.size > CACHE_LIMIT) {
      const oldest = cache.keys().next().value
      if (oldest === undefined) break
      cache.delete(oldest)
    }
  }

  function cached(key: string): CachedPage | undefined {
    const hit = cache.get(key)
    if (!hit) return undefined
    cache.delete(key)
    cache.set(key, hit)
    return hit
  }

  function requestFirst(key: string): Promise<CachedPage> {
    const pending = cacheLoads.get(key)
    if (pending) return pending
    const generation = cacheGeneration
    const request = fetchPage(0).then((page) => {
      const cachedPage: CachedPage = { ...page, at: Date.now() }
      if (generation === cacheGeneration) remember(key, cachedPage)
      return cachedPage
    })
    cacheLoads.set(key, request)
    request.then(
      () => cacheLoads.delete(key),
      () => cacheLoads.delete(key),
    )
    return request
  }

  async function fetchPage(offset: number): Promise<{ items: DriveFile[]; total: number }> {
    const resolved = options()
    const listing = {
      offset,
      take: resolved.pageSize || PAGE_SIZE,
      query: query.value.trim() || undefined,
      order: 'name' as const,
      orderDesc: false,
      recycled: false,
      isFolder: pickerFolderFilter(resolved),
    }
    if (source.value === 'unindexed') return client().unindexed(listing)
    return folderId.value ? client().list(folderId.value, listing) : client().list(null, listing)
  }

  async function revalidate(key: string, seq: number, baseLength: number) {
    try {
      const page = await requestFirst(key)
      if (seq !== loadSeq || cacheKey() !== key) return
      if (items.value.length > baseLength) return
      items.value = page.items
      total.value = page.total
    } catch {
      // The painted page stays; a failed background refresh is not an error.
    }
  }

  async function load(append = false, force = false) {
    const seq = ++loadSeq
    if (append) loadingMore.value = true
    else loading.value = true
    if (!append) error.value = ''

    const key = cacheKey()
    try {
      if (!append && key && !force) {
        const hit = cached(key)
        if (hit) {
          items.value = hit.items
          total.value = hit.total
          loading.value = false
          if (Date.now() - hit.at >= CACHE_TTL) {
            void revalidate(key, seq, hit.items.length)
          }
          return
        }
      }

      const offset = append ? items.value.length : 0
      const page =
        !append && key && !force
          ? await requestFirst(key)
          : await fetchPage(offset).then((listing) => ({ ...listing, at: Date.now() }))
      if (seq !== loadSeq) return
      if (append) {
        items.value = [...items.value, ...page.items]
        total.value = page.total
      } else {
        items.value = page.items
        total.value = page.total
        if (key) remember(key, page)
      }
    } catch (caught) {
      if (seq !== loadSeq) return
      if (caught instanceof DOMException && caught.name === 'AbortError') return
      error.value = describeError(caught)
      if (!append) {
        items.value = []
        total.value = 0
      }
    } finally {
      if (seq === loadSeq) {
        loading.value = false
        loadingMore.value = false
      }
    }
  }

  /** Opens one folder, resolving its breadcrumb chain while the listing loads. */
  async function enter(id: string | null) {
    if (source.value !== 'drive') return
    folderId.value = id
    driveFolder = id
    query.value = ''
    if (id === null) {
      crumbs.value = [{ id: null, name: rootLabel() }]
      driveCrumbs = crumbs.value
      await load()
      return
    }

    const existing = crumbs.value.findIndex((crumb) => crumb.id === id)
    if (existing >= 0) crumbs.value = crumbs.value.slice(0, existing + 1)
    driveCrumbs = crumbs.value

    const chainPromise = client()
      .breadcrumb(id)
      .catch(() => null)
    await load()
    const chain = await chainPromise
    if (!chain || source.value !== 'drive' || folderId.value !== id) return
    crumbs.value = [
      { id: null, name: rootLabel() },
      ...chain.map((crumb) => ({ id: crumb.id, name: crumb.name })),
    ]
    driveCrumbs = crumbs.value
  }

  /** Switches between the indexed tree and the flat unindexed collection. */
  function setSource(next: FilePickerSource) {
    if (next === source.value) return
    if (next === 'unindexed' && options().view === 'folders') return
    if (source.value === 'drive') {
      driveFolder = folderId.value
      driveCrumbs = crumbs.value
    }
    source.value = next
    query.value = ''
    error.value = ''
    items.value = []
    total.value = 0
    if (next === 'unindexed') {
      folderId.value = null
    } else {
      folderId.value = driveFolder
      crumbs.value = driveCrumbs
    }
    void load()
  }

  /** A new open (or new option set) starts from the requested folder, not the last one. */
  function reset() {
    window.clearTimeout(searchTimer)
    source.value = 'drive'
    folderId.value = options().startFolderId
    driveFolder = folderId.value
    crumbs.value = [{ id: null, name: rootLabel() }]
    driveCrumbs = crumbs.value
    query.value = ''
    items.value = []
    total.value = 0
    error.value = ''
    loading.value = false
    loadingMore.value = false
    cache.clear()
    cacheGeneration += 1
    cacheLoads.clear()
    void enter(folderId.value)
  }

  function jumpTo(index: number) {
    const crumb = crumbs.value[index]
    if (!crumb || crumb.id === folderId.value) return
    void enter(crumb.id)
  }

  function search(value: string) {
    query.value = value
    window.clearTimeout(searchTimer)
    searchTimer = window.setTimeout(() => {
      void load()
    }, SEARCH_DEBOUNCE_MS)
  }

  function dispose() {
    window.clearTimeout(searchTimer)
    cacheLoads.clear()
  }

  if (input.immediate !== false) void enter(folderId.value)

  return {
    source,
    folderId,
    crumbs,
    items,
    total,
    loading,
    loadingMore,
    error,
    query,
    hasMore,
    isEmpty,
    load,
    enter,
    jumpTo,
    search,
    setSource,
    reset,
    reload: () => load(false, true),
    loadMore: () => load(true),
    dispose,
  }
}
