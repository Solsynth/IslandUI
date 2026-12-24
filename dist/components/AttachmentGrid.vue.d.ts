import type { FileAttachment } from '../types/media';
/**
 * A collection of attachments in the feed's two shapes.
 *
 * One file draws a box at its own aspect ratio: `flush` clamps the ratio to
 * [0.1, 10], caps the height and fills the empty bands with a blurred copy of
 * the picture, while the default presentation caps the height at `maxHeight`.
 * Several files become a horizontal snap strip with an `n/total` counter,
 * hover arrows and a show-more control past `maxVisible`. Every tile click
 * opens the lightbox with the media-only list, so a PDF in the middle does
 * not break stepping from one picture to the next.
 */
type __VLS_Props = {
    /** Files to show, in display order. */
    attachments: FileAttachment[];
    /** Height cap for the non-flush single box, in pixels. */
    maxHeight?: number;
    /** Tiles shown in the strip before the show-more control appears. */
    maxVisible?: number;
    /** Full-bleed presentation: no single rounding, breaks out of card padding. */
    flush?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    flush: boolean;
    maxHeight: number;
    maxVisible: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
