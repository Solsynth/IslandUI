import type { DriveClient } from '../types/drive';
import { type FilePickerLabels, type FilePickerOptions, type PickedFile } from '../types/picker';
type __VLS_Props = {
    /** Controls dialog visibility; use with `v-model:open`. */
    open?: boolean;
    /** Existing transport; omit to create one from `configureIsland()`. */
    client?: DriveClient;
    /** What to list, accept and call the picker. */
    options?: FilePickerOptions;
    /** Partial overrides for the English default labels. */
    labels?: Partial<FilePickerLabels>;
    /** Allow closing with Escape, the close button and Cancel. Defaults to true. */
    dismissible?: boolean;
};
declare function confirm(): void;
declare function cancel(): void;
declare function clearSelection(): void;
declare function resetPicker(): void;
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {
    confirm: typeof confirm;
    cancel: typeof cancel;
    clearSelection: typeof clearSelection;
    resetPicker: typeof resetPicker;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    error: (message: string) => any;
    "update:open": (open: boolean) => any;
    picked: (files: PickedFile[]) => any;
    cancelled: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((message: string) => any) | undefined;
    "onUpdate:open"?: ((open: boolean) => any) | undefined;
    onPicked?: ((files: PickedFile[]) => any) | undefined;
    onCancelled?: (() => any) | undefined;
}>, {
    open: boolean;
    dismissible: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
