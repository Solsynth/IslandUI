/**
 * A compact copy chip. The label is the accessible name and tooltip naming
 * what is copied ("Copy API key"); after a successful write it swaps to a
 * checkmark and the confirmation label, then returns to rest.
 */
type __VLS_Props = {
    value: string;
    /** Accessible name and tooltip at rest, e.g. "Copy API key". */
    label: string;
    /** Accessible name and tooltip after a successful copy. */
    copiedLabel?: string;
    /** How long the confirmation stays, in milliseconds. */
    resetAfter?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    copied: (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onCopied?: ((value: string) => any) | undefined;
}>, {
    copiedLabel: string;
    resetAfter: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
