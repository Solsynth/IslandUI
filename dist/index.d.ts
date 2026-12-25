import type { Plugin } from 'vue';
import AccountMenu from './components/AccountMenu.vue';
import AppBar from './components/AppBar.vue';
import AppBarNav from './components/AppBarNav.vue';
import AppMark from './components/AppMark.vue';
import AppShell from './components/AppShell.vue';
import AttachmentGrid from './components/AttachmentGrid.vue';
import AttachmentItem from './components/AttachmentItem.vue';
import BrandLockup from './components/BrandLockup.vue';
import ConfirmAction from './components/ConfirmAction.vue';
import ConsolePanel from './components/ConsolePanel.vue';
import CopyButton from './components/CopyButton.vue';
import EmptyState from './components/EmptyState.vue';
import FileImage from './components/FileImage.vue';
import FilePicker from './components/FilePicker.vue';
import FileUpload from './components/FileUpload.vue';
import IconButton from './components/IconButton.vue';
import Lightbox from './components/Lightbox.vue';
import LoadingSkeleton from './components/LoadingSkeleton.vue';
import LocaleSwitch from './components/LocaleSwitch.vue';
import MarkdownContent from './components/MarkdownContent.vue';
import MediaThumb from './components/MediaThumb.vue';
import PageFooter from './components/PageFooter.vue';
import PageHeader from './components/PageHeader.vue';
import SideNav from './components/SideNav.vue';
import StatusNotice from './components/StatusNotice.vue';
import TabBox from './components/TabBox.vue';
import TextField from './components/TextField.vue';
import ThemeToggle from './components/ThemeToggle.vue';
import UserAvatar from './components/UserAvatar.vue';
export { AccountMenu, AppBar, AppBarNav, AppMark, AppShell, AttachmentGrid, AttachmentItem, BrandLockup, ConfirmAction, ConsolePanel, CopyButton, EmptyState, FileImage, FilePicker, FileUpload, IconButton, Lightbox, LoadingSkeleton, LocaleSwitch, MarkdownContent, MediaThumb, PageFooter, PageHeader, SideNav, StatusNotice, TabBox, TextField, ThemeToggle, UserAvatar, };
export { THEME_NAMES } from './types';
export type { ConsoleTab, NoticeItem, ThemeName } from './types';
export { SHELL_COLLAPSED_KEY } from './types/shell';
export type { SideNavItem } from './types/shell';
export type { AccountIdentity, AccountMenuItem, AccountMenuProps, AppBarClaimed, AppBarNavItem, AppBarNavProps, AppBarProps, BrandLockupProps, LocaleOption, LocaleSwitchProps, PageFooterProps, ThemeChoice, ThemeToggleProps, } from './types/chrome';
export type { FileAttachment, FileKind } from './types/media';
export type { DriveBreadcrumb, DriveClient, DriveFile, DriveFileGroup, DriveFileKind, DriveFileObject, DriveListQuery, DrivePage, DrivePermissionStatus, DriveUploadOptions, } from './types/drive';
export { DEFAULT_FILE_PICKER_LABELS } from './types/picker';
export type { FilePickerLabels, FilePickerOptions, FilePickerSource, FilePickerView, PickedFile, ResolvedFilePickerOptions, } from './types/picker';
export { DEFAULT_FILE_UPLOAD_LABELS } from './types/upload';
export type { FileUploadLabels, FileUploadStatus, FileUploadTask, } from './types/upload';
export { configureIsland, getIslandConfig } from './lib/config';
export type { IslandConfig } from './lib/config';
export { ApiError, camelToSnake, createApiClient, snakeToCamel, } from './lib/api';
export type { ApiClient, ApiClientOptions, ApiErrorInit, ApiPage, ApiRequestInit, } from './lib/api';
export { renderMarkdown, renderMarkdownSegments, } from './lib/markdown';
export type { MarkdownRenderOptions, MarkdownSegment } from './lib/markdown';
export { getAspectRatio, getBlurhash, getFileKind, getFileUrl, resolveFileUrl, } from './lib/files';
export { useLightbox } from './lib/lightbox';
export { createDriveClient, getDriveApiBase, uploadDriveFile } from './lib/drive';
export type { DriveClientOptions } from './lib/drive';
export { driveFileExtension, driveFileGroup, driveFileIsPublic, driveFileKind, driveFileMime, driveFileSize, formatBytes, isFileSelectable, normalizePickerOptions, pickerAcceptAttribute, toFileAttachment, } from './lib/driveFiles';
export { useFilePickerBrowser } from './lib/picker';
export type { UseFilePickerBrowserOptions } from './lib/picker';
export { useFileUploads } from './lib/upload';
export type { UseFileUploadsOptions } from './lib/upload';
export { formatLabel } from './lib/labels';
/** Every component the default export registers, keyed by its global name. */
export declare const components: {
    readonly UiAccountMenu: import("vue").DefineComponent<import(".").AccountMenuProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        signout: () => any;
    }, string, import("vue").PublicProps, Readonly<import(".").AccountMenuProps> & Readonly<{
        onSignout?: (() => any) | undefined;
    }>, {
        account: import(".").AccountIdentity | null;
        signInUrl: string;
        items: import(".").AccountMenuItem[];
        signInLabel: string;
        signOutLabel: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiAppBar: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<import(".").AppBarProps> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            sticky: boolean;
            claimed: import(".").AppBarClaimed;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<import(".").AppBarProps> & Readonly<{}>, {}, {}, {}, {}, {
            sticky: boolean;
            claimed: import(".").AppBarClaimed;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<import(".").AppBarProps> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        sticky: boolean;
        claimed: import(".").AppBarClaimed;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            start?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            actions?: (props: {}) => any;
        };
    });
    readonly UiAppBarNav: import("vue").DefineComponent<import(".").AppBarNavProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        select: (item: import(".").AppBarNavItem) => any;
    }, string, import("vue").PublicProps, Readonly<import(".").AppBarNavProps> & Readonly<{
        onSelect?: ((item: import(".").AppBarNavItem) => any) | undefined;
    }>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiAppMark: import("vue").DefineComponent<{
        src?: string | null;
        name?: string;
        size?: number;
        shape?: "chip" | "mark" | "round";
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        src?: string | null;
        name?: string;
        size?: number;
        shape?: "chip" | "mark" | "round";
    }> & Readonly<{}>, {
        src: string | null;
        name: string;
        size: number;
        shape: "mark" | "chip" | "round";
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiAppShell: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            sidebarOpen?: boolean;
            collapsed?: boolean;
        }> & Readonly<{
            "onUpdate:sidebarOpen"?: ((open: boolean) => any) | undefined;
            "onUpdate:collapsed"?: ((collapsed: boolean) => any) | undefined;
        }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            "update:sidebarOpen": (open: boolean) => any;
            "update:collapsed": (collapsed: boolean) => any;
        }, import("vue").PublicProps, {
            sidebarOpen: boolean;
            collapsed: boolean;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            sidebarOpen?: boolean;
            collapsed?: boolean;
        }> & Readonly<{
            "onUpdate:sidebarOpen"?: ((open: boolean) => any) | undefined;
            "onUpdate:collapsed"?: ((collapsed: boolean) => any) | undefined;
        }>, {}, {}, {}, {}, {
            sidebarOpen: boolean;
            collapsed: boolean;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        sidebarOpen?: boolean;
        collapsed?: boolean;
    }> & Readonly<{
        "onUpdate:sidebarOpen"?: ((open: boolean) => any) | undefined;
        "onUpdate:collapsed"?: ((collapsed: boolean) => any) | undefined;
    }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        "update:sidebarOpen": (open: boolean) => any;
        "update:collapsed": (collapsed: boolean) => any;
    }, string, {
        sidebarOpen: boolean;
        collapsed: boolean;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            titlebar?: (props: {}) => any;
        } & {
            sidebar?: (props: {}) => any;
        } & {
            sidebarFooter?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        };
    });
    readonly UiAttachmentGrid: import("vue").DefineComponent<{
        attachments: import(".").FileAttachment[];
        maxHeight?: number;
        maxVisible?: number;
        flush?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        attachments: import(".").FileAttachment[];
        maxHeight?: number;
        maxVisible?: number;
        flush?: boolean;
    }> & Readonly<{}>, {
        flush: boolean;
        maxHeight: number;
        maxVisible: number;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiAttachmentItem: import("vue").DefineComponent<{
        attachment: import(".").FileAttachment;
        clickable?: boolean;
        flush?: boolean;
        fit?: "cover" | "contain";
        transparent?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        click: () => any;
    }, string, import("vue").PublicProps, Readonly<{
        attachment: import(".").FileAttachment;
        clickable?: boolean;
        flush?: boolean;
        fit?: "cover" | "contain";
        transparent?: boolean;
    }> & Readonly<{
        onClick?: (() => any) | undefined;
    }>, {
        clickable: boolean;
        flush: boolean;
        fit: "cover" | "contain";
        transparent: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiBrandLockup: import("vue").DefineComponent<import(".").BrandLockupProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import(".").BrandLockupProps> & Readonly<{}>, {
        src: string;
        tagline: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiConfirmAction: import("vue").DefineComponent<{
        title: string;
        body: string;
        action: string;
        tone?: "error" | "neutral";
        busy?: boolean;
        cancelLabel?: string;
        workingLabel?: string;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        cancel: () => any;
        confirm: () => any;
    }, string, import("vue").PublicProps, Readonly<{
        title: string;
        body: string;
        action: string;
        tone?: "error" | "neutral";
        busy?: boolean;
        cancelLabel?: string;
        workingLabel?: string;
    }> & Readonly<{
        onCancel?: (() => any) | undefined;
        onConfirm?: (() => any) | undefined;
    }>, {
        tone: "error" | "neutral";
        busy: boolean;
        cancelLabel: string;
        workingLabel: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiConsolePanel: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            title?: string;
            description?: string;
            note?: string;
            icon?: import("vue").Component;
            tone?: "default" | "danger";
            flush?: boolean;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            description: string;
            title: string;
            flush: boolean;
            tone: "default" | "danger";
            note: string;
            icon: import("vue").Component;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            title?: string;
            description?: string;
            note?: string;
            icon?: import("vue").Component;
            tone?: "default" | "danger";
            flush?: boolean;
        }> & Readonly<{}>, {}, {}, {}, {}, {
            description: string;
            title: string;
            flush: boolean;
            tone: "default" | "danger";
            note: string;
            icon: import("vue").Component;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        title?: string;
        description?: string;
        note?: string;
        icon?: import("vue").Component;
        tone?: "default" | "danger";
        flush?: boolean;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        description: string;
        title: string;
        flush: boolean;
        tone: "default" | "danger";
        note: string;
        icon: import("vue").Component;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            header?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            footer?: (props: {}) => any;
        };
    });
    readonly UiCopyButton: import("vue").DefineComponent<{
        value: string;
        label: string;
        copiedLabel?: string;
        resetAfter?: number;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        copied: (value: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        value: string;
        label: string;
        copiedLabel?: string;
        resetAfter?: number;
    }> & Readonly<{
        onCopied?: ((value: string) => any) | undefined;
    }>, {
        copiedLabel: string;
        resetAfter: number;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiEmptyState: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            icon?: import("vue").Component;
            title: string;
            body?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            body: string;
            icon: import("vue").Component;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            icon?: import("vue").Component;
            title: string;
            body?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, {
            body: string;
            icon: import("vue").Component;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        icon?: import("vue").Component;
        title: string;
        body?: string;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        body: string;
        icon: import("vue").Component;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        };
    });
    readonly UiFileImage: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            file?: import(".").FileAttachment | null;
            src?: string;
            alt?: string;
            loading?: "lazy" | "eager";
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            src: string;
            alt: string;
            loading: "lazy" | "eager";
            file: import(".").FileAttachment | null;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            file?: import(".").FileAttachment | null;
            src?: string;
            alt?: string;
            loading?: "lazy" | "eager";
        }> & Readonly<{}>, {}, {}, {}, {}, {
            src: string;
            alt: string;
            loading: "lazy" | "eager";
            file: import(".").FileAttachment | null;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        file?: import(".").FileAttachment | null;
        src?: string;
        alt?: string;
        loading?: "lazy" | "eager";
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        src: string;
        alt: string;
        loading: "lazy" | "eager";
        file: import(".").FileAttachment | null;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            fallback?: (props: {}) => any;
        };
    });
    readonly UiFilePicker: import("vue").DefineComponent<{
        open?: boolean;
        client?: import(".").DriveClient;
        options?: import(".").FilePickerOptions;
        labels?: Partial<import(".").FilePickerLabels>;
        dismissible?: boolean;
    }, {
        confirm: () => void;
        cancel: () => void;
        clearSelection: () => void;
        resetPicker: () => void;
    }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        error: (message: string) => any;
        "update:open": (open: boolean) => any;
        picked: (files: import(".").PickedFile[]) => any;
        cancelled: () => any;
    }, string, import("vue").PublicProps, Readonly<{
        open?: boolean;
        client?: import(".").DriveClient;
        options?: import(".").FilePickerOptions;
        labels?: Partial<import(".").FilePickerLabels>;
        dismissible?: boolean;
    }> & Readonly<{
        onError?: ((message: string) => any) | undefined;
        "onUpdate:open"?: ((open: boolean) => any) | undefined;
        onPicked?: ((files: import(".").PickedFile[]) => any) | undefined;
        onCancelled?: (() => any) | undefined;
    }>, {
        open: boolean;
        dismissible: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiFileUpload: import("vue").DefineComponent<{
        client?: import(".").DriveClient;
        parentId?: string | null;
        indexed?: boolean;
        multiple?: boolean;
        accept?: string;
        disabled?: boolean;
        variant?: "dropzone" | "button";
        maxSize?: number;
        showQueue?: boolean;
        labels?: Partial<import(".").FileUploadLabels>;
    }, {
        tasks: import("vue").Ref<{
            id: string;
            name: string;
            size: number;
            progress: number;
            status: import(".").FileUploadStatus;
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
        }[], import(".").FileUploadTask[] | {
            id: string;
            name: string;
            size: number;
            progress: number;
            status: import(".").FileUploadStatus;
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
        uploaded: (file: import(".").DriveFile) => any;
        "update:busy": (busy: boolean) => any;
    }, string, import("vue").PublicProps, Readonly<{
        client?: import(".").DriveClient;
        parentId?: string | null;
        indexed?: boolean;
        multiple?: boolean;
        accept?: string;
        disabled?: boolean;
        variant?: "dropzone" | "button";
        maxSize?: number;
        showQueue?: boolean;
        labels?: Partial<import(".").FileUploadLabels>;
    }> & Readonly<{
        onError?: ((message: string, file: File) => any) | undefined;
        onUploaded?: ((file: import(".").DriveFile) => any) | undefined;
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
    readonly UiIconButton: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            label: string;
            tone?: "neutral" | "danger";
            disabled?: boolean;
            size?: "xs" | "sm";
        }> & Readonly<{
            onClick?: ((event: MouseEvent) => any) | undefined;
        }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            click: (event: MouseEvent) => any;
        }, import("vue").PublicProps, {
            size: "xs" | "sm";
            tone: "neutral" | "danger";
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            label: string;
            tone?: "neutral" | "danger";
            disabled?: boolean;
            size?: "xs" | "sm";
        }> & Readonly<{
            onClick?: ((event: MouseEvent) => any) | undefined;
        }>, {}, {}, {}, {}, {
            size: "xs" | "sm";
            tone: "neutral" | "danger";
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        label: string;
        tone?: "neutral" | "danger";
        disabled?: boolean;
        size?: "xs" | "sm";
    }> & Readonly<{
        onClick?: ((event: MouseEvent) => any) | undefined;
    }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        click: (event: MouseEvent) => any;
    }, string, {
        size: "xs" | "sm";
        tone: "neutral" | "danger";
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        };
    });
    readonly UiLightbox: import("vue").DefineComponent<{}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
    readonly UiLoadingSkeleton: import("vue").DefineComponent<{
        rows?: number;
        columns?: number[];
        height?: string;
        rules?: boolean;
        header?: boolean;
        variant?: "columns" | "rows" | "feed";
        compact?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        rows?: number;
        columns?: number[];
        height?: string;
        rules?: boolean;
        header?: boolean;
        variant?: "columns" | "rows" | "feed";
        compact?: boolean;
    }> & Readonly<{}>, {
        header: boolean;
        height: string;
        variant: "columns" | "rows" | "feed";
        columns: number[];
        rows: number;
        rules: boolean;
        compact: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiLocaleSwitch: import("vue").DefineComponent<import(".").LocaleSwitchProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        "update:modelValue": (locale: string) => any;
    }, string, import("vue").PublicProps, Readonly<import(".").LocaleSwitchProps> & Readonly<{
        "onUpdate:modelValue"?: ((locale: string) => any) | undefined;
    }>, {
        label: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiMarkdownContent: import("vue").DefineComponent<{
        content: string;
        embedPosts?: boolean;
        postEmbed?: import("vue").Component;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        content: string;
        embedPosts?: boolean;
        postEmbed?: import("vue").Component;
    }> & Readonly<{}>, {
        embedPosts: boolean;
        postEmbed: import("vue").Component;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiMediaThumb: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            file?: import(".").FileAttachment | null;
            alt?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {}, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            file?: import(".").FileAttachment | null;
            alt?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        file?: import(".").FileAttachment | null;
        alt?: string;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {}, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        };
    });
    readonly UiPageFooter: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<import(".").PageFooterProps> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            copyright: string;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<import(".").PageFooterProps> & Readonly<{}>, {}, {}, {}, {}, {
            copyright: string;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<import(".").PageFooterProps> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        copyright: string;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            links?: (props: {}) => any;
        };
    });
    readonly UiPageHeader: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            title: string;
            description?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {}, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            title: string;
            description?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        title: string;
        description?: string;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {}, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            meta?: (props: {}) => any;
        } & {
            actions?: (props: {}) => any;
        };
    });
    readonly UiSideNav: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            items: import(".").SideNavItem[];
        }> & Readonly<{
            onSelect?: ((item: import(".").SideNavItem) => any) | undefined;
        }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            select: (item: import(".").SideNavItem) => any;
        }, import("vue").PublicProps, {}, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            items: import(".").SideNavItem[];
        }> & Readonly<{
            onSelect?: ((item: import(".").SideNavItem) => any) | undefined;
        }>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        items: import(".").SideNavItem[];
    }> & Readonly<{
        onSelect?: ((item: import(".").SideNavItem) => any) | undefined;
    }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        select: (item: import(".").SideNavItem) => any;
    }, string, {}, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            footer?: (props: {}) => any;
        };
    });
    readonly UiStatusNotice: import("vue").DefineComponent<{
        items: import("./types").NoticeItem[];
        dismissLabel?: string;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        dismiss: (id: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        items: import("./types").NoticeItem[];
        dismissLabel?: string;
    }> & Readonly<{
        onDismiss?: ((id: string) => any) | undefined;
    }>, {
        dismissLabel: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiTabBox: import("vue").DefineComponent<{
        tabs: import("./types").ConsoleTab[];
        active: string;
        label: string;
        flush?: boolean;
        linkComponent?: import("vue").Component;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        select: (key: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        tabs: import("./types").ConsoleTab[];
        active: string;
        label: string;
        flush?: boolean;
        linkComponent?: import("vue").Component;
    }> & Readonly<{
        onSelect?: ((key: string) => any) | undefined;
    }>, {
        flush: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiTextField: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            label?: string;
            as?: "input" | "textarea" | "select";
            size?: "md" | "sm" | "xs";
            type?: string;
            bare?: boolean;
            invalid?: boolean;
            hint?: string;
            hintTone?: "warning";
            placeholder?: string;
            disabled?: boolean;
            rows?: number;
            controlClass?: string;
            rootClass?: string;
            suffixIcon?: import("vue").Component | string;
            modelModifiers?: {
                number?: boolean;
            };
        } & {
            modelValue?: string | number;
        }> & Readonly<{
            "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
        }>, {
            focus: () => void | undefined;
            el: import("vue").Ref<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>;
        }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            "update:modelValue": (value: string | number) => any;
        }, import("vue").PublicProps, {
            size: "xs" | "sm" | "md";
            type: string;
            modelValue: string | number;
            as: "input" | "select" | "textarea";
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            label?: string;
            as?: "input" | "textarea" | "select";
            size?: "md" | "sm" | "xs";
            type?: string;
            bare?: boolean;
            invalid?: boolean;
            hint?: string;
            hintTone?: "warning";
            placeholder?: string;
            disabled?: boolean;
            rows?: number;
            controlClass?: string;
            rootClass?: string;
            suffixIcon?: import("vue").Component | string;
            modelModifiers?: {
                number?: boolean;
            };
        } & {
            modelValue?: string | number;
        }> & Readonly<{
            "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
        }>, {
            focus: () => void | undefined;
            el: import("vue").Ref<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>;
        }, {}, {}, {}, {
            size: "xs" | "sm" | "md";
            type: string;
            modelValue: string | number;
            as: "input" | "select" | "textarea";
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        label?: string;
        as?: "input" | "textarea" | "select";
        size?: "md" | "sm" | "xs";
        type?: string;
        bare?: boolean;
        invalid?: boolean;
        hint?: string;
        hintTone?: "warning";
        placeholder?: string;
        disabled?: boolean;
        rows?: number;
        controlClass?: string;
        rootClass?: string;
        suffixIcon?: import("vue").Component | string;
        modelModifiers?: {
            number?: boolean;
        };
    } & {
        modelValue?: string | number;
    }> & Readonly<{
        "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
    }>, {
        focus: () => void | undefined;
        el: import("vue").Ref<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>;
    }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        "update:modelValue": (value: string | number) => any;
    }, string, {
        size: "xs" | "sm" | "md";
        type: string;
        modelValue: string | number;
        as: "input" | "select" | "textarea";
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        } & {
            suffix?: (props: {}) => any;
        } & {
            action?: (props: {}) => any;
        };
    });
    readonly UiThemeToggle: import("vue").DefineComponent<import(".").ThemeToggleProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        "update:modelValue": (theme: import(".").ThemeChoice) => any;
    }, string, import("vue").PublicProps, Readonly<import(".").ThemeToggleProps> & Readonly<{
        "onUpdate:modelValue"?: ((theme: import(".").ThemeChoice) => any) | undefined;
    }>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiUserAvatar: import("vue").DefineComponent<{
        src?: string;
        name?: string | null;
        size?: "xs" | "sm" | "md" | "lg";
        square?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        src?: string;
        name?: string | null;
        size?: "xs" | "sm" | "md" | "lg";
        square?: boolean;
    }> & Readonly<{}>, {
        size: "xs" | "sm" | "md" | "lg";
        square: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
};
/**
 * Optional global registration: `app.use(IslandUi)`. Explicit imports are
 * preferred; the plugin exists for prototypes and the catalog.
 */
declare const IslandUi: Plugin;
export default IslandUi;
