import type { NoticeItem } from '../types';
/**
 * The shell's floating status stack. It floats above the page and modal sheets
 * so a result is visible wherever the action happened, keeps the console's
 * `OK` / `ERROR` marker, and lets a reader dismiss any item without waiting
 * for its deadline. Errors announce assertively; confirmations do not.
 *
 * Presentational: the app owns the notice store and passes `items` plus the
 * `dismiss` handler.
 */
type __VLS_Props = {
    items: NoticeItem[];
    /** Localized name for each item's close button. */
    dismissLabel?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    dismiss: (id: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onDismiss?: ((id: string) => any) | undefined;
}>, {
    dismissLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
