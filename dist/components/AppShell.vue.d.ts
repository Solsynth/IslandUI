/**
 * The console shell: a sticky titlebar over a desktop sidebar that collapses
 * to an icon rail, and a fixed mobile drawer with a backdrop. The titlebar
 * slot carries the app bar; the sidebar slot carries SideNav and any footer.
 * Content scrolls on its own while the titlebar and sidebar stay put.
 */
type __VLS_Props = {
    /** Whether the mobile drawer is open; supports `v-model:sidebar-open`. */
    sidebarOpen?: boolean;
    /** Whether the desktop sidebar is collapsed to an icon rail; supports `v-model:collapsed`. */
    collapsed?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        titlebar?: (props: {}) => any;
    } & {
        sidebar?: (props: {}) => any;
    } & {
        sidebarFooter?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:sidebarOpen": (open: boolean) => any;
    "update:collapsed": (collapsed: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:sidebarOpen"?: ((open: boolean) => any) | undefined;
    "onUpdate:collapsed"?: ((collapsed: boolean) => any) | undefined;
}>, {
    sidebarOpen: boolean;
    collapsed: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
