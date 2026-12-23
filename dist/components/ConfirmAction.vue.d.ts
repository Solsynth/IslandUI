/**
 * The one confirmation surface. A destructive action states what it destroys
 * in the body and repeats the verb on the button, so the two never disagree.
 *
 * The dialog uses the native `<dialog>` element so the browser provides the
 * top layer, focus containment and Escape handling. The caller owns the open
 * state by mounting and unmounting the component.
 */
type __VLS_Props = {
    title: string;
    body: string;
    /** Verb for the confirming button; keep it identical to the action label. */
    action: string;
    tone?: 'error' | 'neutral';
    busy?: boolean;
    /** Localized label for the dismissing button. */
    cancelLabel?: string;
    /** Localized label shown while `busy` is true. */
    workingLabel?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    confirm: () => any;
    cancel: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onConfirm?: (() => any) | undefined;
    onCancel?: (() => any) | undefined;
}>, {
    tone: "error" | "neutral";
    busy: boolean;
    cancelLabel: string;
    workingLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
