import type { FileAttachment } from '../types/media';
/**
 * A Drive picture cropped to fill its box, for avatars, covers and row
 * thumbnails.
 *
 * A grid attachment is drawn at the file's own aspect ratio, which is wrong
 * here: the picture would sit in a band at the top of a square and leave the
 * element's surface showing. A mark only needs the bytes, so it addresses the
 * file id directly and lets `object-fit` crop. The id is the durable half of a
 * reference; a stored URL is the drive's answer at one moment and stops
 * working once re-signed. The default slot is the caller's fallback for a
 * missing or broken file.
 */
type __VLS_Props = {
    /** Solian file reference to draw. */
    file?: FileAttachment | null;
    /** Alternative text; decorative art passes nothing. */
    alt?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
