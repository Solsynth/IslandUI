import type { FileAttachment, FileKind } from '../types/media';
/**
 * The public read URL of one Drive file on the configured drive origin.
 * `variant: 'thumbnail'` asks the drive for its generated thumbnail.
 */
export declare function getFileUrl(fileId: string, variant?: 'thumbnail'): string;
/**
 * Resolve the read URL for a file reference. An absolute `file.url` wins;
 * a root-relative URL is not an origin of its own, so the durable `file.id`
 * is used against the configured drive instead of prefixing the app host.
 * A relative URL with no usable id is returned as-is.
 */
export declare function resolveFileUrl(file: Pick<FileAttachment, 'id' | 'url'> | null | undefined, variant?: 'thumbnail'): string;
/**
 * Classify a file MIME-first, falling back to the filename extension only
 * when the MIME type is missing or the generic octet-stream.
 */
export declare function getFileKind(mimeType: string | null | undefined, name?: string | null): FileKind;
/** The blurhash for a file: the top-level field wins over `fileMeta.blurhash`. */
export declare function getBlurhash(file: {
    blurhash?: unknown;
    fileMeta?: Record<string, unknown>;
} | null | undefined): string | undefined;
/**
 * The file's display aspect ratio (width / height): explicit dimensions in
 * `fileMeta` first, then `fileMeta.ratio`, then a 4:3 fallback so a box
 * always has a shape before the bytes arrive.
 */
export declare function getAspectRatio(file: {
    fileMeta?: Record<string, unknown>;
} | null | undefined): number;
