import { getIslandConfig } from './config'
import type { FileAttachment, FileKind } from '../types/media'

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'ico', 'avif']
const VIDEO_EXTENSIONS = ['mp4', 'webm', 'ogg', 'mov', 'mkv', 'avi', 'flv', 'm4v', '3gp']
const AUDIO_EXTENSIONS = ['mp3', 'wav', 'ogg', 'm4a', 'flac', 'aac', 'wma', 'opus']

const ABSOLUTE_URL = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i

function extensionOf(name: string): string {
  const clean = name.split(/[?#]/)[0] ?? ''
  const dot = clean.lastIndexOf('.')
  return dot >= 0 ? clean.slice(dot + 1).toLowerCase() : ''
}

function positiveNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed) && parsed > 0) return parsed
  }
  return null
}

/**
 * The public read URL of one Drive file on the configured drive origin.
 * `variant: 'thumbnail'` asks the drive for its generated thumbnail.
 */
export function getFileUrl(fileId: string, variant?: 'thumbnail'): string {
  if (!fileId) return ''
  const base = getIslandConfig().driveBaseUrl.replace(/\/+$/, '')
  const url = `${base}/drive/files/${encodeURIComponent(fileId)}`
  return variant === 'thumbnail' ? `${url}?thumbnail=true` : url
}

/**
 * Resolve the read URL for a file reference. An absolute `file.url` wins;
 * a root-relative URL is not an origin of its own, so the durable `file.id`
 * is used against the configured drive instead of prefixing the app host.
 * A relative URL with no usable id is returned as-is.
 */
export function resolveFileUrl(
  file: Pick<FileAttachment, 'id' | 'url'> | null | undefined,
  variant?: 'thumbnail',
): string {
  if (!file) return ''
  const url = typeof file.url === 'string' ? file.url.trim() : ''
  if (url && ABSOLUTE_URL.test(url)) return url
  if (file.id) return getFileUrl(file.id, variant)
  return url
}

/**
 * Classify a file MIME-first, falling back to the filename extension only
 * when the MIME type is missing or the generic octet-stream.
 */
export function getFileKind(
  mimeType: string | null | undefined,
  name?: string | null,
): FileKind {
  const mime = (mimeType ?? '').trim().toLowerCase()
  if (mime.startsWith('image/')) return 'image'
  if (mime.startsWith('video/')) return 'video'
  if (mime.startsWith('audio/')) return 'audio'

  if (!mime || mime === 'application/octet-stream') {
    const extension = extensionOf(name ?? '')
    if (IMAGE_EXTENSIONS.includes(extension)) return 'image'
    if (VIDEO_EXTENSIONS.includes(extension)) return 'video'
    if (AUDIO_EXTENSIONS.includes(extension)) return 'audio'
  }
  return 'file'
}

/** The blurhash for a file: the top-level field wins over `fileMeta.blurhash`. */
export function getBlurhash(
  file: { blurhash?: unknown; fileMeta?: Record<string, unknown> } | null | undefined,
): string | undefined {
  if (!file) return undefined
  if (typeof file.blurhash === 'string' && file.blurhash) return file.blurhash
  const meta = file.fileMeta?.blurhash
  if (typeof meta === 'string' && meta) return meta
  return undefined
}

/**
 * The file's display aspect ratio (width / height): explicit dimensions in
 * `fileMeta` first, then `fileMeta.ratio`, then a 4:3 fallback so a box
 * always has a shape before the bytes arrive.
 */
export function getAspectRatio(
  file: { fileMeta?: Record<string, unknown> } | null | undefined,
): number {
  const meta = file?.fileMeta
  const width = positiveNumber(meta?.width)
  const height = positiveNumber(meta?.height)
  if (width && height) return width / height
  const ratio = positiveNumber(meta?.ratio)
  if (ratio) return ratio
  return 4 / 3
}
