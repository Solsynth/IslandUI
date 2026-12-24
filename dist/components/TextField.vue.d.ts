import { type Component } from 'vue';
/**
 * The console's single field: a filled well with a floating caption and an
 * optional suffix icon or action.
 *
 * At rest the caption sits centered on the value line. On focus, or once there
 * is a value, it rises to the top edge and stays there. Focus thickens the
 * outline in the signal colour, and an invalid field keeps the error tone.
 *
 * A field whose name lives in the surrounding chrome — a search box in a
 * toolbar, a filter in a list header — sets `bare`: no caption, no notch, and
 * its name comes from `aria-label` through attribute fallthrough.
 */
type __VLS_Props = {
    /** Visible caption. Required unless `bare`. */
    label?: string;
    /** Which element to render. */
    as?: 'input' | 'textarea' | 'select';
    /** Height tier; matches the button size it sits beside. */
    size?: 'md' | 'sm' | 'xs';
    /** Input type; ignored by textarea and select. */
    type?: string;
    /** Drops the caption and its reserved line, for chrome-level controls. */
    bare?: boolean;
    /** Draws the field in the error tone and marks the control invalid. */
    invalid?: boolean;
    /** Helper text under the field, in the error tone when `invalid`. */
    hint?: string;
    /** Tints the hint without marking the control invalid. */
    hintTone?: 'warning';
    placeholder?: string;
    disabled?: boolean;
    /** Visible lines for a textarea; ignored by the other elements. */
    rows?: number;
    /** Extra classes for the control itself, e.g. `font-mono`. */
    controlClass?: string;
    /** Extra classes for the wrapper, for spacing at the call site. */
    rootClass?: string;
    /** Optional suffix icon component. */
    suffixIcon?: Component | string;
    /** Vue's `.number` modifier on a component `v-model`. */
    modelModifiers?: {
        number?: boolean;
    };
};
type __VLS_ModelProps = {
    modelValue?: string | number;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
        suffix?: (props: {}) => any;
    } & {
        action?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {
    focus: () => void | undefined;
    el: import("vue").Ref<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement | null, HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement | null>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md";
    type: string;
    modelValue: string | number;
    as: "input" | "select" | "textarea";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
