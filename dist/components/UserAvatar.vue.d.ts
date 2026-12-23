/**
 * Round identity mark. One component for people and publishers, because both
 * carry a display name and an optional picture and the two are often rendered
 * side by side in a list.
 *
 * A missing picture and a broken image both fall back to initials, and failing
 * that to a neutral glyph, so a stale file reference never leaves a hole. The
 * failure latch is keyed on the source, so a row reused for a different
 * identity retries while one that already failed never re-requests.
 */
type __VLS_Props = {
    /** Image URL, resolved by the caller. */
    src?: string;
    /** Name used for the accessible label and the initials fallback. */
    name?: string | null;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Square corner for a list tile rather than a person. */
    square?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "xs" | "sm" | "md" | "lg";
    square: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
