import { type Component } from 'vue';
/**
 * A grouped region of a page: a tonal plate with a caption, an optional
 * description and icon, a body, and an optional footer. Separation comes from
 * the surface tone and the space around it, never from a rule inside the body;
 * a table that reaches the panel edge closes itself with its own header rule
 * (`.table-bleed`).
 *
 * `flush` drops the body inset so a full-bleed list can meet the card edge
 * while the header keeps the panel rhythm.
 */
type __VLS_Props = {
    title?: string;
    /** One line of context under the title, in the faint tone. */
    description?: string;
    /** Right-aligned count or metadata beside the title. */
    note?: string;
    /** Optional glyph tile opening the header. */
    icon?: Component;
    tone?: 'default' | 'danger';
    /** Remove the body's inset. */
    flush?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        header?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        footer?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    description: string;
    title: string;
    flush: boolean;
    tone: "default" | "danger";
    note: string;
    icon: Component;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
