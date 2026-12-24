import type { AppBarProps } from '../types/chrome';
declare const __VLS_template: () => {
    __VLS_Slots: {
        start?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        actions?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<AppBarProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<AppBarProps> & Readonly<{}>, {
    sticky: boolean;
    claimed: import("..").AppBarClaimed;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
