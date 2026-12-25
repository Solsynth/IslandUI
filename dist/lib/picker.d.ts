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
import type { DriveClient, DriveFile } from '../types/drive';
import type { FilePickerSource, ResolvedFilePickerOptions } from '../types/picker';
export interface PickerCrumb {
    id: string | null;
    name: string;
}
export interface UseFilePickerBrowserOptions {
    /** Client or getter; a getter lets a parent swap the transport in place. */
    client: DriveClient | (() => DriveClient);
    /** Normalized options or getter, so a reopened picker sees newer rules. */
    options: ResolvedFilePickerOptions | (() => ResolvedFilePickerOptions);
    /** Label for the drive root crumb, localized by the caller. */
    rootLabel?: () => string;
    /** Maps a caught request failure to a sentence the picker can show. */
    describeError?: (caught: unknown) => string;
    /** Load the start folder immediately; pass false for closed dialogs. Defaults to true. */
    immediate?: boolean;
}
export declare function useFilePickerBrowser(input: UseFilePickerBrowserOptions): {
    source: import("vue").Ref<FilePickerSource, FilePickerSource>;
    folderId: import("vue").Ref<string | null, string | null>;
    crumbs: import("vue").Ref<{
        id: string | null;
        name: string;
    }[], PickerCrumb[] | {
        id: string | null;
        name: string;
    }[]>;
    items: import("vue").Ref<{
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
    }[], DriveFile[] | {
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
    }[]>;
    total: import("vue").Ref<number, number>;
    loading: import("vue").Ref<boolean, boolean>;
    loadingMore: import("vue").Ref<boolean, boolean>;
    error: import("vue").Ref<string, string>;
    query: import("vue").Ref<string, string>;
    hasMore: import("vue").ComputedRef<boolean>;
    isEmpty: import("vue").ComputedRef<boolean>;
    load: (append?: boolean, force?: boolean) => Promise<void>;
    enter: (id: string | null) => Promise<void>;
    jumpTo: (index: number) => void;
    search: (value: string) => void;
    setSource: (next: FilePickerSource) => void;
    reset: () => void;
    reload: () => Promise<void>;
    loadMore: () => Promise<void>;
    dispose: () => void;
};
