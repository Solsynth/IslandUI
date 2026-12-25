/**
 * Drive file presentation helpers: classification, accepted-filter matching,
 * size formatting, picker option normalization, and conversion to the
 * `FileAttachment` shape that `FileImage` / `AttachmentGrid` draw.
 */

import type { DriveFile, DriveFileGroup, DriveFileKind } from '../types/drive'
import type { FileAttachment } from '../types/media'
import type { FilePickerLabels, FilePickerOptions, ResolvedFilePickerOptions } from '../types/picker'

const EXTENSION_GROUPS: Record<DriveFileGroup, string[]> = {
  folder: [],
  image: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'heic', 'svg', 'bmp', 'tif', 'tiff', 'ico'],
  video: ['mp4', 'mov', 'mkv', 'webm', 'avi', 'm4v', 'mpg', 'mpeg', 'ogv'],
  audio: ['mp3', 'flac', 'wav', 'ogg', 'm4a', 'aac', 'opus', 'wma'],
  document: ['pdf', 'doc', 'docx', 'odt', 'rtf', 'txt', 'md', 'markdown', 'pages', 'ppt', 'pptx', 'odp', 'key'],
  archive: ['zip', 'tar', 'gz', 'tgz', 'bz2', 'xz', 'zst', '7z', 'rar', 'dmg', 'iso'],
  code: [
    'js', 'mjs', 'cjs', 'ts', 'tsx', 'jsx', 'vue', 'py', 'go', 'rs', 'rb', 'java', 'kt',
    'c', 'h', 'cpp', 'hpp', 'cs', 'sh', 'zsh', 'bash', 'css', 'scss', 'less', 'html', 'htm',
    'xml', 'yaml', 'yml', 'toml', 'ini', 'env', 'sql', 'proto', 'graphql',
  ],
  data: ['json', 'jsonl', 'ndjson', 'csv', 'tsv', 'xls', 'xlsx', 'ods', 'parquet', 'sqlite', 'db'],
}

const EXTENSION_MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  bmp: 'image/bmp',
  ico: 'image/x-icon',
  mp4: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  mkv: 'video/x-matroska',
  avi: 'video/x-msvideo',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  flac: 'audio/flac',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  opus: 'audio/opus',
  pdf: 'application/pdf',
  txt: 'text/plain',
  md: 'text/markdown',
  csv: 'text/csv',
  json: 'application/json',
  zip: 'application/zip',
  gz: 'application/gzip',
  tar: 'application/x-tar',
  zst: 'application/zstd',
}

const MIME_GROUP_PREFIXES: [string, DriveFileGroup][] = [
  ['image/', 'image'],
  ['video/', 'video'],
  ['audio/', 'audio'],
]

/** Extension of a file name, lowercase and without the dot. */
export function driveFileExtension(name: string | null | undefined): string {
  const clean = (name ?? '').split(/[?#]/)[0] ?? ''
  const dot = clean.lastIndexOf('.')
  return dot >= 0 ? clean.slice(dot + 1).toLowerCase() : ''
}

/**
 * MIME type for a drive row: explicit object MIME first, then metadata, then
 * a small filename-extension table, then generic octet-stream.
 */
export function driveFileMime(file: DriveFile): string {
  if (file.isFolder) return 'inode/directory'
  const direct = file.object?.mimeType
  if (typeof direct === 'string' && direct.trim()) return direct
  const meta = (file.fileMeta ?? file.object?.meta ?? {}) as Record<string, unknown>
  const fromMeta = meta.mime_type ?? meta.mimeType ?? meta.content_type
  if (typeof fromMeta === 'string' && fromMeta.trim()) return fromMeta
  return EXTENSION_MIME[driveFileExtension(file.name)] ?? 'application/octet-stream'
}

/** Byte size of a drive file, zero when the server did not report one. */
export function driveFileSize(file: DriveFile): number {
  const size = file.object?.size ?? (file.fileMeta as Record<string, unknown> | null)?.size
  return typeof size === 'number' && Number.isFinite(size) && size > 0 ? size : 0
}

/** Broad family of a drive object, used by the picker's acceptance rules. */
export function driveFileGroup(file: DriveFile): DriveFileGroup {
  if (file.isFolder) return 'folder'
  const extension = driveFileExtension(file.name)
  const mime = driveFileMime(file).toLowerCase()
  for (const [prefix, group] of MIME_GROUP_PREFIXES) {
    if (mime.startsWith(prefix)) return group
  }
  // A known extension wins over a broad MIME family: a CSV served as text/csv
  // is tabular data, not a text document, and a ZIP served as
  // application/octet-stream is still an archive.
  for (const [group, extensions] of Object.entries(EXTENSION_GROUPS) as [DriveFileGroup, string[]][]) {
    if (extensions.includes(extension)) return group
  }
  if (
    mime === 'application/pdf' ||
    mime.startsWith('text/') ||
    mime.includes('word') ||
    mime.includes('presentation') ||
    mime.includes('opendocument.text')
  ) {
    return 'document'
  }
  return 'document'
}

const GROUP_LABELS: Record<DriveFileGroup, string> = {
  folder: 'Folder',
  image: 'Image',
  video: 'Video',
  audio: 'Audio',
  document: 'Document',
  archive: 'Archive',
  code: 'Source',
  data: 'Data',
}

/** Display kind for one drive object: its family plus a short English label. */
export function driveFileKind(file: DriveFile): DriveFileKind {
  const group = driveFileGroup(file)
  if (group === 'document' && !file.isFolder) {
    const extension = driveFileExtension(file.name)
    if (extension === 'pdf') return { group, label: 'PDF' }
    if (extension) return { group, label: extension.toUpperCase() }
  }
  return { group, label: GROUP_LABELS[group] }
}

/** Humans read bytes in powers of 1024; small sizes keep one decimal place. */
export function formatBytes(bytes: number | null | undefined, digits = 1): string {
  if (!bytes || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const exponent = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)))
  const value = bytes / 1024 ** exponent
  const fixed = exponent === 0 ? Math.round(value).toString() : value.toFixed(digits)
  return `${fixed.replace(/\.0+$/, '')} ${units[exponent]}`
}

/** Accepted families for a picker request, with all defaults applied. */
export function normalizePickerOptions(options: FilePickerOptions = {}): ResolvedFilePickerOptions {
  return {
    view: options.view === 'folders' || options.view === 'any' ? options.view : 'files',
    multiple: options.multiple === true,
    mimeTypes: (options.mimeTypes ?? []).map((value) => value.trim()).filter(Boolean),
    kinds: (options.kinds ?? []).map((value) => value.trim().toLowerCase()).filter(Boolean),
    extensions: (options.extensions ?? [])
      .map((value) => value.trim().replace(/^\./, '').toLowerCase())
      .filter(Boolean),
    startFolderId: options.startFolderId?.trim() || null,
    upload: options.upload === true,
    title: options.title?.trim() ?? '',
    description: options.description?.trim() ?? '',
    emptyHint: options.emptyHint?.trim() ?? '',
    allowUnindexed: options.allowUnindexed !== false,
    pageSize: options.pageSize && options.pageSize > 0 ? options.pageSize : 100,
  }
}

function matchesMime(file: DriveFile, accepted: string[]): boolean {
  const mime = driveFileMime(file).toLowerCase()
  return accepted.some((rule) => {
    const wanted = rule.trim().toLowerCase()
    if (!wanted) return false
    if (wanted.endsWith('/*')) return mime.startsWith(wanted.slice(0, -1))
    return mime === wanted
  })
}

function hasAcceptanceRules(options: ResolvedFilePickerOptions): boolean {
  return options.mimeTypes.length > 0 || options.kinds.length > 0 || options.extensions.length > 0
}

/**
 * True when the current view accepts this object. Folders stay navigable in
 * every view, but they are only selectable when the view permits folders;
 * files are checked against each acceptance rule the caller supplied.
 */
export function isFileSelectable(file: DriveFile, options: ResolvedFilePickerOptions): boolean {
  if (file.isFolder) return options.view === 'folders' || options.view === 'any'
  if (options.view === 'folders') return false
  if (!hasAcceptanceRules(options)) return true

  if (options.mimeTypes.length > 0 && !matchesMime(file, options.mimeTypes)) return false
  if (options.kinds.length > 0) {
    const group = driveFileGroup(file)
    if (!options.kinds.some((kind) => kind === group)) return false
  }
  if (options.extensions.length > 0) {
    const extension = driveFileExtension(file.name)
    if (!options.extensions.some((wanted) => wanted === extension)) return false
  }
  return true
}

/** The `accept` attribute for a picker's upload input, derived from its rules. */
export function pickerAcceptAttribute(options: ResolvedFilePickerOptions): string {
  const parts = [...options.mimeTypes, ...options.extensions.map((extension) => `.${extension}`)]
  return parts.join(',')
}

/** Listing filter that keeps a folder-only view to folders. */
export function pickerFolderFilter(options: ResolvedFilePickerOptions): boolean | undefined {
  return options.view === 'folders' ? true : undefined
}

/** True when the file carries a public grant (the marketplace needs this). */
export function driveFileIsPublic(file: DriveFile): boolean {
  return file.permissionStatus?.visibility === 'public'
}

/**
 * Convert a drive row into the shared media reference shape. The id stays
 * authoritative; `resolveFileUrl` / `FileImage` derive the read URL from it.
 */
export function toFileAttachment(file: DriveFile): FileAttachment {
  const objectMeta = (file.object?.meta ?? {}) as Record<string, unknown>
  const topMeta = (file.fileMeta ?? {}) as Record<string, unknown>
  const merged: Record<string, unknown> = { ...objectMeta, ...topMeta }
  return {
    id: file.id,
    name: file.name,
    mimeType: driveFileMime(file),
    hasCompression: file.object?.hasCompression,
    hasThumbnail: file.object?.hasThumbnail,
    fileMeta: merged,
  }
}

/** Localized short kind label for a picker row. */
export function localizedKindLabel(group: DriveFileGroup, labels: FilePickerLabels): string {
  switch (group) {
    case 'folder':
      return labels.kindFolder
    case 'image':
      return labels.kindImage
    case 'video':
      return labels.kindVideo
    case 'audio':
      return labels.kindAudio
    case 'archive':
      return labels.kindArchive
    case 'code':
      return labels.kindCode
    case 'data':
      return labels.kindData
    default:
      return labels.kindDocument
  }
}
