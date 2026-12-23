import type { Component } from 'vue';
/**
 * An empty region is an invitation, not a mood: one tinted glyph, a plain
 * sentence about what is missing, and the action that fills it. The default
 * slot holds that action, so a caller cannot leave the state without a way
 * out.
 *
 * When a body is present the title is only a caption — the section header
 * already names the object — so the explanation carries the weight. A title
 * without a body is the whole message and takes the primary line instead.
 */
type __VLS_Props = {
    icon?: Component;
    title: string;
    body?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    body: string;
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
