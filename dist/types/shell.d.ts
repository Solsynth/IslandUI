import type { Component } from 'vue';
/**
 * Injection key AppShell uses to hand its desktop rail state to SideNav. The
 * provided value is a computed boolean so the rail reacts when `collapsed`
 * toggles without prop drilling.
 */
export declare const SHELL_COLLAPSED_KEY = "island:shell-collapsed";
/**
 * One row in the console sidebar. Rows with a `to` render through the host
 * app's RouterLink; rows without one are plain buttons for local views.
 */
export interface SideNavItem {
    /** Stable identity used as the row key and reported by `select`. */
    key: string;
    /** Visible row text, also the accessible name when the rail is collapsed. */
    label: string;
    /** Optional leading glyph component. */
    icon?: Component;
    /** Route destination; omitted rows render as buttons. */
    to?: string;
    /** Set false to keep the row out of the sidebar. */
    visible?: boolean;
    /** Marks the row current for local switches or views without a router. */
    active?: boolean;
}
