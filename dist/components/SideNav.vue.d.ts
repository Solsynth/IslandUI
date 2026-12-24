import { type SideNavItem } from '../types/shell';
/**
 * Vertical navigation for the console sidebar. A row with `to` is a route
 * link resolved through the host app's global RouterLink; a row without one
 * is a button for a local view switch. The active row takes a tonal fill and
 * `aria-current="page"`.
 *
 * When the enclosing AppShell collapses to an icon rail, labels are hidden
 * and each row keeps its name through `aria-label` and `title`.
 */
type __VLS_Props = {
    /** Rows in display order; entries with `visible: false` are omitted. */
    items: SideNavItem[];
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        footer?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (item: SideNavItem) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((item: SideNavItem) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
