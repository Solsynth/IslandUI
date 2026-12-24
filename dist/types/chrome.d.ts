import type { Component } from 'vue';
/** A brand lockup's mark, wordmark and optional second line. */
export interface BrandLockupProps {
    /** Product or network name, set as the bold wordmark. */
    name: string;
    /** Optional line of context set in the faint tone under the name. */
    tagline?: string;
    /** Monogram or glyph artwork rendered inside the tinted mark box. */
    src?: string;
}
/** How the app bar claims its plate as the page moves. */
export type AppBarClaimed = 'scroll' | 'always' | 'never';
/** The sticky header above the page; slot-driven for each surface. */
export interface AppBarProps {
    /** Pin the bar to the top of the viewport. */
    sticky?: boolean;
    /** `scroll` claims a plate after 4 px of movement; `always` or `never` pin it. */
    claimed?: AppBarClaimed;
}
/** One destination in the horizontal app navigation. */
export interface AppBarNavItem {
    /** Stable identity used as the key and reported by `select`. */
    key: string;
    /** Visible label, also the accessible name. */
    label: string;
    /** Optional leading glyph component. */
    icon?: Component;
    /** Route destination; omitted items render as local buttons. */
    to?: string;
    /** Set false to keep the entry out of the strip. */
    visible?: boolean;
    /** Marks the entry current for local switches or views without a router. */
    active?: boolean;
}
/** Destinations exposed by AppBarNav. */
export interface AppBarNavProps {
    /** Entries in display order; `visible: false` entries are omitted. */
    items: AppBarNavItem[];
}
/** The signed-in account identity shown above the account menu. */
export interface AccountIdentity {
    /** Display name, set in bold above the handle. */
    name: string;
    /** Account handle without the leading `@`. */
    handle: string;
    /** Avatar image URL; a round identity mark stands in while absent or broken. */
    avatar?: string;
}
/** One row inside the account menu. */
export interface AccountMenuItem {
    /** Stable identity used as the key. */
    key: string;
    /** Visible row text. */
    label: string;
    /** Optional leading glyph component. */
    icon?: Component;
    /** Destination for the row. External rows ignore the route link. */
    to?: string;
    /** Opens the destination in a new tab. */
    external?: boolean;
    /** Draws the row in the error tone for destructive destinations. */
    danger?: boolean;
}
/** Props for the account avatar and its dropdown. */
export interface AccountMenuProps {
    /** Signed-in identity; null or absent renders the signed-out state. */
    account?: AccountIdentity | null;
    /** Destination for the signed-out sign-in button. */
    signInUrl?: string;
    /** Rows shown between the identity block and the sign-out row. */
    items?: AccountMenuItem[];
    /** Label for the signed-out button. */
    signInLabel?: string;
    /** Label for the sign-out row. */
    signOutLabel?: string;
}
/** The two theme choices the toggle switches between. */
export type ThemeChoice = 'light' | 'dark';
/** Props for the light/dark theme toggle. */
export interface ThemeToggleProps {
    /** The currently active theme. */
    modelValue: ThemeChoice;
}
/** One option offered by the locale picker. */
export interface LocaleOption {
    /** Locale tag submitted as the new model value. */
    value: string;
    /** Visible option text. */
    label: string;
}
/** Props for the compact language selector. */
export interface LocaleSwitchProps {
    /** Locales offered in display order. */
    locales: LocaleOption[];
    /** The currently active locale value. */
    modelValue: string;
    /** Accessible label for the select. */
    label?: string;
}
/** Props for the quiet page footer. */
export interface PageFooterProps {
    /** Copyright line on the left; the `links` slot sits opposite. */
    copyright?: string;
}
