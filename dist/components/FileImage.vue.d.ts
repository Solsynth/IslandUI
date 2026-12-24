import type { FileAttachment } from '../types/media';
/**
 * A Drive picture that fills its box: the lazy-loaded bytes, a blurhash
 * placeholder while they travel, and a skeleton until the first paint.
 *
 * Source precedence is a direct `src`, then a file's absolute `url`, then a
 * URL derived from its id (the thumbnail variant when the drive reports one).
 * A reference with no image at all renders the `fallback` slot, so callers
 * drawing an avatar or a card can supply their own icon or initials.
 */
type __VLS_Props = {
    /** Solian file reference whose id or URL addresses the picture. */
    file?: FileAttachment | null;
    /** Direct image URL; takes precedence over `file`. */
    src?: string;
    /** Alternative text for the picture. */
    alt?: string;
    /** Loading strategy for the underlying image. */
    loading?: 'lazy' | 'eager';
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        fallback?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    src: string;
    alt: string;
    loading: "lazy" | "eager";
    file: FileAttachment | null;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
