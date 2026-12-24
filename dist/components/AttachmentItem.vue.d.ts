import type { FileAttachment } from '../types/media';
/**
 * One attachment tile: an image through FileImage, a muted video with a play
 * overlay, or an icon card for audio and generic files.
 *
 * Clicking media opens the shared lightbox with this file; clicking a generic
 * file opens its download URL in a new tab. `clickable="false"` lets a parent
 * such as AttachmentGrid own the click and supply a media list.
 */
type __VLS_Props = {
    /** The file to draw. */
    attachment: FileAttachment;
    /** Handle clicks and open media or the download. */
    clickable?: boolean;
    /** Full-bleed presentation: no corner rounding. */
    flush?: boolean;
    /** How image and video fill the box; `contain` letterboxes. */
    fit?: 'cover' | 'contain';
    /** Leave the surface transparent so a backdrop shows through. */
    transparent?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: (() => any) | undefined;
}>, {
    clickable: boolean;
    flush: boolean;
    fit: "cover" | "contain";
    transparent: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
