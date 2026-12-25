import type { DriveClient, DriveFile } from '../types/drive';
import { type FileUploadLabels, type FileUploadTask } from '../types/upload';
type __VLS_Props = {
    /** Existing transport; omit to create one from `configureIsland()`. */
    client?: DriveClient;
    /** Folder that receives indexed uploads; null uploads to the drive root. */
    parentId?: string | null;
    /** Join the drive folder tree (default). Pass false for unindexed uploads. */
    indexed?: boolean;
    /** Permit choosing or dropping more than one file. */
    multiple?: boolean;
    /** Native `accept` filter, e.g. `image/*,.pdf`. */
    accept?: string;
    disabled?: boolean;
    /** `dropzone` is the full target; `button` is an inline trigger. */
    variant?: 'dropzone' | 'button';
    /** Reject files larger than this many bytes before uploading. */
    maxSize?: number;
    /** Draw the task list under the control. Defaults to true. */
    showQueue?: boolean;
    /** Partial overrides for the English default labels. */
    labels?: Partial<FileUploadLabels>;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {
    tasks: import("vue").Ref<{
        id: string;
        name: string;
        size: number;
        progress: number;
        status: import("..").FileUploadStatus;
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
        status: import("..").FileUploadStatus;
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
    busy: import("vue").ComputedRef<boolean>;
    enqueue: (files: File[]) => string[];
    cancel: (id: string) => void;
    retry: (id: string) => void;
    remove: (id: string) => void;
    clearFinished: () => void;
    reset: () => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    error: (message: string, file: File) => any;
    uploaded: (file: DriveFile) => any;
    "update:busy": (busy: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((message: string, file: File) => any) | undefined;
    onUploaded?: ((file: DriveFile) => any) | undefined;
    "onUpdate:busy"?: ((busy: boolean) => any) | undefined;
}>, {
    disabled: boolean;
    indexed: boolean;
    parentId: string | null;
    accept: string;
    multiple: boolean;
    variant: "button" | "dropzone";
    showQueue: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
