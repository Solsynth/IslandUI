/**
 * The mark for an app, service, realm or workspace: its artwork when one is
 * supplied, then a monogram of its name, then a neutral glyph. A missing or
 * broken picture never leaves a hole in a row or card.
 *
 * The caller resolves artwork to a URL (`src`); the failure latch is keyed on
 * that URL so a replaced picture gets a fresh chance to load.
 */
type __VLS_Props = {
    /** Image URL, resolved by the caller. */
    src?: string | null;
    name?: string;
    /** Rendered box size in pixels. */
    size?: number;
    /** `chip` rounds the corners, `mark` squares them, `round` is a circle. */
    shape?: 'chip' | 'mark' | 'round';
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    src: string | null;
    name: string;
    size: number;
    shape: "chip" | "mark" | "round";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
