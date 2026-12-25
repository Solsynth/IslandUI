/**
 * Drive wire and client types for the shared file picker and uploader.
 *
 * The API client camelizes response keys, so these types describe the shape
 * components consume. `DriveClient` is an interface rather than a class so an
 * app can wrap its own transport (or a mock, in tests and the catalog) without
 * adopting the default HTTP client.
 */
/** The immutable object row attached to a drive file. */
export interface DriveFileObject {
    id?: string;
    size?: number;
    mimeType?: string;
    hash?: string;
    storageKey?: string | null;
    meta?: Record<string, unknown> | null;
    hasCompression?: boolean;
    hasThumbnail?: boolean;
    createdAt?: string;
    updatedAt?: string;
}
/** The caller's effective permissions on one file. */
export interface DrivePermissionStatus {
    readable?: boolean;
    writable?: boolean;
    deletable?: boolean;
    shareable?: boolean;
    manageable?: boolean;
    visibility?: 'public' | 'private' | string;
    inheritAcl?: boolean;
    effectiveMask?: number;
    inheritedFrom?: string | null;
}
/** One file or folder returned by the drive listing endpoints. */
export interface DriveFile {
    id: string;
    name: string;
    description?: string | null;
    accountId?: string;
    workspaceId?: string | null;
    poolId?: string | null;
    objectId?: string | null;
    parentId?: string | null;
    indexed?: boolean;
    isFolder: boolean;
    isMarkedRecycle?: boolean;
    expiredAt?: string | null;
    fileMeta?: Record<string, unknown> | null;
    userMeta?: Record<string, unknown> | null;
    usage?: string | null;
    applicationType?: string | null;
    status?: number;
    createdAt?: string;
    updatedAt?: string;
    object?: DriveFileObject | null;
    children?: DriveFile[] | null;
    childrenCount?: number;
    permissionStatus?: DrivePermissionStatus;
}
/** One step on the trail from the drive root to a folder. */
export interface DriveBreadcrumb {
    id: string;
    name: string;
    parentId?: string | null;
    isFolder?: boolean;
}
/** Listing filters accepted by `DriveClient.list` and `unindexed`. */
export interface DriveListQuery {
    offset?: number;
    take?: number;
    query?: string;
    order?: 'date' | 'name' | 'size';
    orderDesc?: boolean;
    poolId?: string;
    isFolder?: boolean;
    indexed?: boolean;
    recycled?: boolean;
}
/** One page of a drive listing, with the X-Total count when present. */
export interface DrivePage<T = DriveFile> {
    items: T[];
    total: number;
}
/** Per-file options for an upload through a `DriveClient`. */
export interface DriveUploadOptions {
    /** Folder that receives an indexed file; null (or absent) is the drive root. */
    parentId?: string | null;
    /**
     * Whether the upload joins the folder tree. Defaults to true. Picker
     * uploads that should not litter the user's drive pass false and live in
     * the unindexed collection instead.
     */
    indexed?: boolean;
    /** Storage pool override; the server picks the account's default when absent. */
    poolId?: string;
    usage?: string;
    applicationType?: string;
    description?: string;
    /** Called with 0–100 as bytes leave the browser. */
    onProgress?: (percent: number) => void;
    /** Cancels the transfer and best-effort cancels the server-side task. */
    signal?: AbortSignal;
}
/** The transport one picker or uploader instance talks to. */
export interface DriveClient {
    /** The API mount, without a trailing slash, used for upload requests. */
    readonly baseUrl: string;
    /** Lists the children of a folder; null lists the indexed root. */
    list(folderId: string | null, query?: DriveListQuery, signal?: AbortSignal): Promise<DrivePage<DriveFile>>;
    /** Lists the account's unindexed uploads (a flat collection). */
    unindexed(query?: DriveListQuery, signal?: AbortSignal): Promise<DrivePage<DriveFile>>;
    /** Resolves the trail from the root to one folder. */
    breadcrumb(folderId: string, signal?: AbortSignal): Promise<DriveBreadcrumb[]>;
    /** Reads one file row. */
    file(fileId: string, signal?: AbortSignal): Promise<DriveFile>;
    /** Uploads bytes and resolves with the committed file row. */
    upload(file: File, options?: DriveUploadOptions): Promise<DriveFile>;
    /** Best-effort cancellation of a prepared upload task. */
    cancelUpload(taskId: string): Promise<void>;
}
/** Broad families used to filter what a picker offers. */
export type DriveFileGroup = 'folder' | 'image' | 'video' | 'audio' | 'document' | 'archive' | 'code' | 'data';
/** How a drive file is labelled and grouped for filtering. */
export interface DriveFileKind {
    group: DriveFileGroup;
    /** Short human label, e.g. `Image`, `PDF`, `PNG`. */
    label: string;
}
