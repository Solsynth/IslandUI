/**
 * A Solian file reference as embedded in posts, profiles and other API
 * payloads. The services serialize through Go's `omitempty`, so flags and
 * `name` may be absent on sparse objects; consumers must treat them as
 * optional.
 */
export interface FileAttachment {
    id: string;
    name: string;
    url?: string | null;
    mimeType: string;
    hasCompression?: boolean;
    hasThumbnail?: boolean;
    fileMeta: Record<string, unknown>;
}
/** How a file is presented: three media viewers and a generic download. */
export type FileKind = 'image' | 'video' | 'audio' | 'file';
