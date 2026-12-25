/**
 * Headless upload queue shared by `FileUpload` and available to apps that
 * need their own controls.
 *
 * Files wait in a small queue (two concurrent transfers by default), report
 * progress through `DriveClient.upload`, and can be cancelled, retried, or
 * dismissed. The queue owns the `File` objects for retries; callers only see
 * plain task snapshots.
 */
import type { DriveClient, DriveFile } from '../types/drive';
import type { FileUploadStatus, FileUploadTask } from '../types/upload';
export interface UseFileUploadsOptions {
    client: DriveClient | (() => DriveClient);
    /** Target folder; defaults to the drive root. */
    parentId?: string | null | (() => string | null);
    /** Join the drive folder tree (default true) or stay unindexed. */
    indexed?: boolean | (() => boolean);
    poolId?: string | (() => string | undefined);
    usage?: string | (() => string | undefined);
    applicationType?: string | (() => string | undefined);
    /** Concurrent transfers; defaults to 2. */
    concurrency?: number;
    /** Return a human message to reject a file before any bytes move. */
    validate?: (file: File) => string | null;
    onUploaded?: (file: DriveFile, task: FileUploadTask) => void;
    onFailed?: (message: string, file: File, task: FileUploadTask) => void;
}
/** Builds a reactive upload queue. Call once per upload surface. */
export declare function useFileUploads(options: UseFileUploadsOptions): {
    tasks: import("vue").Ref<{
        id: string;
        name: string;
        size: number;
        progress: number;
        status: FileUploadStatus;
        error: string;
        result?: {
            id: string;
            name: string;
            description?: string | null | undefined;
            accountId?: string | undefined;
            workspaceId?: string | null | undefined;
            poolId?: string | null | undefined;
            objectId?: string | null | undefined;
            parentId?: string | null | undefined;
            indexed?: boolean | undefined;
            isFolder: boolean;
            isMarkedRecycle?: boolean | undefined;
            expiredAt?: string | null | undefined;
            fileMeta?: (Record<string, unknown> | null) | undefined;
            userMeta?: (Record<string, unknown> | null) | undefined;
            usage?: string | null | undefined;
            applicationType?: string | null | undefined;
            status?: number | undefined;
            createdAt?: string | undefined;
            updatedAt?: string | undefined;
            object?: {
                id?: string | undefined;
                size?: number | undefined;
                mimeType?: string | undefined;
                hash?: string | undefined;
                storageKey?: string | null | undefined;
                meta?: (Record<string, unknown> | null) | undefined;
                hasCompression?: boolean | undefined;
                hasThumbnail?: boolean | undefined;
                createdAt?: string | undefined;
                updatedAt?: string | undefined;
            } | null | undefined;
            children?: /*elided*/ any[] | null | undefined;
            childrenCount?: number | undefined;
            permissionStatus?: {
                readable?: boolean | undefined;
                writable?: boolean | undefined;
                deletable?: boolean | undefined;
                shareable?: boolean | undefined;
                manageable?: boolean | undefined;
                visibility?: "public" | "private" | string | undefined;
                inheritAcl?: boolean | undefined;
                effectiveMask?: number | undefined;
                inheritedFrom?: string | null | undefined;
            } | undefined;
        } | undefined;
        retryable?: boolean | undefined;
    }[], FileUploadTask[] | {
        id: string;
        name: string;
        size: number;
        progress: number;
        status: FileUploadStatus;
        error: string;
        result?: {
            id: string;
            name: string;
            description?: string | null | undefined;
            accountId?: string | undefined;
            workspaceId?: string | null | undefined;
            poolId?: string | null | undefined;
            objectId?: string | null | undefined;
            parentId?: string | null | undefined;
            indexed?: boolean | undefined;
            isFolder: boolean;
            isMarkedRecycle?: boolean | undefined;
            expiredAt?: string | null | undefined;
            fileMeta?: (Record<string, unknown> | null) | undefined;
            userMeta?: (Record<string, unknown> | null) | undefined;
            usage?: string | null | undefined;
            applicationType?: string | null | undefined;
            status?: number | undefined;
            createdAt?: string | undefined;
            updatedAt?: string | undefined;
            object?: {
                id?: string | undefined;
                size?: number | undefined;
                mimeType?: string | undefined;
                hash?: string | undefined;
                storageKey?: string | null | undefined;
                meta?: (Record<string, unknown> | null) | undefined;
                hasCompression?: boolean | undefined;
                hasThumbnail?: boolean | undefined;
                createdAt?: string | undefined;
                updatedAt?: string | undefined;
            } | null | undefined;
            children?: /*elided*/ any[] | null | undefined;
            childrenCount?: number | undefined;
            permissionStatus?: {
                readable?: boolean | undefined;
                writable?: boolean | undefined;
                deletable?: boolean | undefined;
                shareable?: boolean | undefined;
                manageable?: boolean | undefined;
                visibility?: "public" | "private" | string | undefined;
                inheritAcl?: boolean | undefined;
                effectiveMask?: number | undefined;
                inheritedFrom?: string | null | undefined;
            } | undefined;
        } | undefined;
        retryable?: boolean | undefined;
    }[]>;
    active: import("vue").ComputedRef<{
        id: string;
        name: string;
        size: number;
        progress: number;
        status: FileUploadStatus;
        error: string;
        result?: {
            id: string;
            name: string;
            description?: string | null | undefined;
            accountId?: string | undefined;
            workspaceId?: string | null | undefined;
            poolId?: string | null | undefined;
            objectId?: string | null | undefined;
            parentId?: string | null | undefined;
            indexed?: boolean | undefined;
            isFolder: boolean;
            isMarkedRecycle?: boolean | undefined;
            expiredAt?: string | null | undefined;
            fileMeta?: (Record<string, unknown> | null) | undefined;
            userMeta?: (Record<string, unknown> | null) | undefined;
            usage?: string | null | undefined;
            applicationType?: string | null | undefined;
            status?: number | undefined;
            createdAt?: string | undefined;
            updatedAt?: string | undefined;
            object?: {
                id?: string | undefined;
                size?: number | undefined;
                mimeType?: string | undefined;
                hash?: string | undefined;
                storageKey?: string | null | undefined;
                meta?: (Record<string, unknown> | null) | undefined;
                hasCompression?: boolean | undefined;
                hasThumbnail?: boolean | undefined;
                createdAt?: string | undefined;
                updatedAt?: string | undefined;
            } | null | undefined;
            children?: /*elided*/ any[] | null | undefined;
            childrenCount?: number | undefined;
            permissionStatus?: {
                readable?: boolean | undefined;
                writable?: boolean | undefined;
                deletable?: boolean | undefined;
                shareable?: boolean | undefined;
                manageable?: boolean | undefined;
                visibility?: "public" | "private" | string | undefined;
                inheritAcl?: boolean | undefined;
                effectiveMask?: number | undefined;
                inheritedFrom?: string | null | undefined;
            } | undefined;
        } | undefined;
        retryable?: boolean | undefined;
    }[]>;
    activeCount: import("vue").ComputedRef<number>;
    busy: import("vue").ComputedRef<boolean>;
    overallProgress: import("vue").ComputedRef<number>;
    enqueue: (files: File[]) => string[];
    cancel: (id: string) => void;
    retry: (id: string) => void;
    remove: (id: string) => void;
    clearFinished: () => void;
    reset: () => void;
};
