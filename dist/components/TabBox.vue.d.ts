import { type Component } from 'vue';
import type { ConsoleTab } from '../types';
/**
 * The console's boxed tab strip: a tonal rail whose active tab is filled with
 * `raised` stock. A tab with a `to` is a route link (settings sections); one
 * without is a local view switch and renders a toggle button, so both read as
 * the same control without a second set of classes.
 *
 * Pass `linkComponent` where the app's own link component is required (for
 * example NuxtLink). Without it, tabs resolve the globally registered
 * RouterLink, so the package carries no router dependency of its own.
 */
type __VLS_Props = {
    tabs: ConsoleTab[];
    active: string;
    /** Accessible name for the strip, e.g. "Settings sections". */
    label: string;
    /** Drop the strip's bottom margin when the caller spaces it itself. */
    flush?: boolean;
    /** Component used for tabs that carry `to`. */
    linkComponent?: Component;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (key: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((key: string) => any) | undefined;
}>, {
    flush: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
