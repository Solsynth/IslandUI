import type { DriveFile } from './drive';
/** What a picker may select. */
export type FilePickerView = 'files' | 'folders' | 'any';
/** Which collection the picker is listing. */
export type FilePickerSource = 'drive' | 'unindexed';
/** The request shape for a picker surface. Every field is optional. */
export interface FilePickerOptions {
    /** Files, folders, or both. Defaults to `files`. */
    view?: FilePickerView;
    /** Allow more than one selection. Defaults to false. */
    multiple?: boolean;
    /** MIME rules the app accepts; `image/*` matches a whole family. */
    mimeTypes?: string[];
    /** Broad file families (`image`, `document`, `code`, …) the app accepts. */
    kinds?: string[];
    /** Extensions without the dot that the app accepts. */
    extensions?: string[];
    /** Folder to open first; null (or absent) opens the drive root. */
    startFolderId?: string | null;
    /** Offer uploading new files while picking. */
    upload?: boolean;
    /** Heading drawn above the listing. */
    title?: string;
    /** Short guidance under the heading. */
    description?: string;
    /** Shown when the open folder holds nothing the view accepts. */
    emptyHint?: string;
    /** Show the Drive / Uploads source switch. Defaults to true. */
    allowUnindexed?: boolean;
    /** Rows per listing request. Defaults to 100. */
    pageSize?: number;
}
/** Normalized picker options: every default applied. */
export interface ResolvedFilePickerOptions {
    view: FilePickerView;
    multiple: boolean;
    mimeTypes: string[];
    kinds: string[];
    extensions: string[];
    startFolderId: string | null;
    upload: boolean;
    title: string;
    description: string;
    emptyHint: string;
    allowUnindexed: boolean;
    pageSize: number;
}
/**
 * Every visible string in the picker. Pass a partial map to translate or
 * reword; `{name}`, `{folder}`, `{query}`, `{n}`, and `{percent}` are
 * interpolated by the component.
 */
export interface FilePickerLabels {
    root: string;
    title: string;
    description: string;
    breadcrumb: string;
    up: string;
    openFolder: string;
    search: string;
    searchPlaceholder: string;
    searchUnindexed: string;
    retry: string;
    loadMore: string;
    loadingMore: string;
    cancel: string;
    close: string;
    select: string;
    selectedOne: string;
    selectedMany: string;
    nothingSelected: string;
    empty: string;
    emptyFiltered: string;
    emptySearch: string;
    emptyUnindexed: string;
    sources: string;
    driveTab: string;
    unindexedTab: string;
    upload: string;
    uploading: string;
    uploadingFile: string;
    drop: string;
    dropHintFolder: string;
    dropHintUnindexed: string;
    new: string;
    removeNew: string;
    notAccepted: string;
    errorForbidden: string;
    errorMissing: string;
    errorUnknown: string;
    errorUpload: string;
    kindFolder: string;
    kindImage: string;
    kindVideo: string;
    kindAudio: string;
    kindDocument: string;
    kindArchive: string;
    kindCode: string;
    kindData: string;
}
/** A picked object: the drive row plus the facts a consumer usually needs. */
export interface PickedFile {
    /** Durable file id; the half every reference keeps. */
    id: string;
    name: string;
    isFolder: boolean;
    mimeType: string;
    size: number;
    extension: string;
    kind: string;
    parentId: string | null;
    createdAt: string;
    updatedAt: string;
    /** True when the file carries a public grant (needed by reader-facing apps). */
    isPublic: boolean;
    /** The camelized API row, untouched. */
    file: DriveFile;
}
/** Default English labels; every picker renders these unless overridden. */
export declare const DEFAULT_FILE_PICKER_LABELS: FilePickerLabels;
