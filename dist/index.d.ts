import type { Plugin } from 'vue';
import AppMark from './components/AppMark.vue';
import ConfirmAction from './components/ConfirmAction.vue';
import ConsolePanel from './components/ConsolePanel.vue';
import CopyButton from './components/CopyButton.vue';
import EmptyState from './components/EmptyState.vue';
import IconButton from './components/IconButton.vue';
import LoadingSkeleton from './components/LoadingSkeleton.vue';
import PageHeader from './components/PageHeader.vue';
import StatusNotice from './components/StatusNotice.vue';
import TabBox from './components/TabBox.vue';
import TextField from './components/TextField.vue';
import UserAvatar from './components/UserAvatar.vue';
export { AppMark, ConfirmAction, ConsolePanel, CopyButton, EmptyState, IconButton, LoadingSkeleton, PageHeader, StatusNotice, TabBox, TextField, UserAvatar, };
export { THEME_NAMES } from './types';
export type { ConsoleTab, NoticeItem, ThemeName } from './types';
/** Every component the default export registers, keyed by its global name. */
export declare const components: {
    readonly UiAppMark: import("vue").DefineComponent<{
        src?: string | null;
        name?: string;
        size?: number;
        shape?: "chip" | "mark" | "round";
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        src?: string | null;
        name?: string;
        size?: number;
        shape?: "chip" | "mark" | "round";
    }> & Readonly<{}>, {
        src: string | null;
        name: string;
        size: number;
        shape: "chip" | "mark" | "round";
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiConfirmAction: import("vue").DefineComponent<{
        title: string;
        body: string;
        action: string;
        tone?: "error" | "neutral";
        busy?: boolean;
        cancelLabel?: string;
        workingLabel?: string;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        confirm: () => any;
        cancel: () => any;
    }, string, import("vue").PublicProps, Readonly<{
        title: string;
        body: string;
        action: string;
        tone?: "error" | "neutral";
        busy?: boolean;
        cancelLabel?: string;
        workingLabel?: string;
    }> & Readonly<{
        onConfirm?: (() => any) | undefined;
        onCancel?: (() => any) | undefined;
    }>, {
        tone: "error" | "neutral";
        busy: boolean;
        cancelLabel: string;
        workingLabel: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiConsolePanel: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            title?: string;
            description?: string;
            note?: string;
            icon?: import("vue").Component;
            tone?: "default" | "danger";
            flush?: boolean;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            description: string;
            title: string;
            tone: "default" | "danger";
            note: string;
            icon: import("vue").Component;
            flush: boolean;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            title?: string;
            description?: string;
            note?: string;
            icon?: import("vue").Component;
            tone?: "default" | "danger";
            flush?: boolean;
        }> & Readonly<{}>, {}, {}, {}, {}, {
            description: string;
            title: string;
            tone: "default" | "danger";
            note: string;
            icon: import("vue").Component;
            flush: boolean;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        title?: string;
        description?: string;
        note?: string;
        icon?: import("vue").Component;
        tone?: "default" | "danger";
        flush?: boolean;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        description: string;
        title: string;
        tone: "default" | "danger";
        note: string;
        icon: import("vue").Component;
        flush: boolean;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            header?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            footer?: (props: {}) => any;
        };
    });
    readonly UiCopyButton: import("vue").DefineComponent<{
        value: string;
        label: string;
        copiedLabel?: string;
        resetAfter?: number;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        copied: (value: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        value: string;
        label: string;
        copiedLabel?: string;
        resetAfter?: number;
    }> & Readonly<{
        onCopied?: ((value: string) => any) | undefined;
    }>, {
        copiedLabel: string;
        resetAfter: number;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiEmptyState: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            icon?: import("vue").Component;
            title: string;
            body?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {
            body: string;
            icon: import("vue").Component;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            icon?: import("vue").Component;
            title: string;
            body?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, {
            body: string;
            icon: import("vue").Component;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        icon?: import("vue").Component;
        title: string;
        body?: string;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {
        body: string;
        icon: import("vue").Component;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        };
    });
    readonly UiIconButton: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            label: string;
            tone?: "neutral" | "danger";
            disabled?: boolean;
            size?: "xs" | "sm";
        }> & Readonly<{
            onClick?: ((event: MouseEvent) => any) | undefined;
        }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            click: (event: MouseEvent) => any;
        }, import("vue").PublicProps, {
            size: "xs" | "sm";
            tone: "neutral" | "danger";
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            label: string;
            tone?: "neutral" | "danger";
            disabled?: boolean;
            size?: "xs" | "sm";
        }> & Readonly<{
            onClick?: ((event: MouseEvent) => any) | undefined;
        }>, {}, {}, {}, {}, {
            size: "xs" | "sm";
            tone: "neutral" | "danger";
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        label: string;
        tone?: "neutral" | "danger";
        disabled?: boolean;
        size?: "xs" | "sm";
    }> & Readonly<{
        onClick?: ((event: MouseEvent) => any) | undefined;
    }>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        click: (event: MouseEvent) => any;
    }, string, {
        size: "xs" | "sm";
        tone: "neutral" | "danger";
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        };
    });
    readonly UiLoadingSkeleton: import("vue").DefineComponent<{
        rows?: number;
        columns?: number[];
        height?: string;
        rules?: boolean;
        header?: boolean;
        variant?: "columns" | "rows" | "feed";
        compact?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        rows?: number;
        columns?: number[];
        height?: string;
        rules?: boolean;
        header?: boolean;
        variant?: "columns" | "rows" | "feed";
        compact?: boolean;
    }> & Readonly<{}>, {
        header: boolean;
        height: string;
        columns: number[];
        rows: number;
        rules: boolean;
        variant: "columns" | "rows" | "feed";
        compact: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiPageHeader: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            title: string;
            description?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, import("vue").PublicProps, {}, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            title: string;
            description?: string;
        }> & Readonly<{}>, {}, {}, {}, {}, {}>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        title: string;
        description?: string;
    }> & Readonly<{}>, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, {}, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            meta?: (props: {}) => any;
        } & {
            actions?: (props: {}) => any;
        };
    });
    readonly UiStatusNotice: import("vue").DefineComponent<{
        items: import("./types").NoticeItem[];
        dismissLabel?: string;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        dismiss: (id: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        items: import("./types").NoticeItem[];
        dismissLabel?: string;
    }> & Readonly<{
        onDismiss?: ((id: string) => any) | undefined;
    }>, {
        dismissLabel: string;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiTabBox: import("vue").DefineComponent<{
        tabs: import("./types").ConsoleTab[];
        active: string;
        label: string;
        flush?: boolean;
        linkComponent?: import("vue").Component;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        select: (key: string) => any;
    }, string, import("vue").PublicProps, Readonly<{
        tabs: import("./types").ConsoleTab[];
        active: string;
        label: string;
        flush?: boolean;
        linkComponent?: import("vue").Component;
    }> & Readonly<{
        onSelect?: ((key: string) => any) | undefined;
    }>, {
        flush: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
    readonly UiTextField: {
        new (...args: any[]): import("vue").CreateComponentPublicInstanceWithMixins<Readonly<{
            label?: string;
            as?: "input" | "textarea" | "select";
            size?: "md" | "sm" | "xs";
            type?: string;
            bare?: boolean;
            invalid?: boolean;
            hint?: string;
            hintTone?: "warning";
            placeholder?: string;
            disabled?: boolean;
            rows?: number;
            controlClass?: string;
            rootClass?: string;
            suffixIcon?: import("vue").Component | string;
            modelModifiers?: {
                number?: boolean;
            };
        } & {
            modelValue?: string | number;
        }> & Readonly<{
            "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
        }>, {
            focus: () => void | undefined;
            el: import("vue").Ref<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>;
        }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
            "update:modelValue": (value: string | number) => any;
        }, import("vue").PublicProps, {
            size: "xs" | "sm" | "md";
            type: string;
            as: "input" | "select" | "textarea";
            modelValue: string | number;
        }, false, {}, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, {}, any, import("vue").ComponentProvideOptions, {
            P: {};
            B: {};
            D: {};
            C: {};
            M: {};
            Defaults: {};
        }, Readonly<{
            label?: string;
            as?: "input" | "textarea" | "select";
            size?: "md" | "sm" | "xs";
            type?: string;
            bare?: boolean;
            invalid?: boolean;
            hint?: string;
            hintTone?: "warning";
            placeholder?: string;
            disabled?: boolean;
            rows?: number;
            controlClass?: string;
            rootClass?: string;
            suffixIcon?: import("vue").Component | string;
            modelModifiers?: {
                number?: boolean;
            };
        } & {
            modelValue?: string | number;
        }> & Readonly<{
            "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
        }>, {
            focus: () => void | undefined;
            el: import("vue").Ref<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>;
        }, {}, {}, {}, {
            size: "xs" | "sm" | "md";
            type: string;
            as: "input" | "select" | "textarea";
            modelValue: string | number;
        }>;
        __isFragment?: never;
        __isTeleport?: never;
        __isSuspense?: never;
    } & import("vue").ComponentOptionsBase<Readonly<{
        label?: string;
        as?: "input" | "textarea" | "select";
        size?: "md" | "sm" | "xs";
        type?: string;
        bare?: boolean;
        invalid?: boolean;
        hint?: string;
        hintTone?: "warning";
        placeholder?: string;
        disabled?: boolean;
        rows?: number;
        controlClass?: string;
        rootClass?: string;
        suffixIcon?: import("vue").Component | string;
        modelModifiers?: {
            number?: boolean;
        };
    } & {
        modelValue?: string | number;
    }> & Readonly<{
        "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
    }>, {
        focus: () => void | undefined;
        el: import("vue").Ref<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>;
    }, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
        "update:modelValue": (value: string | number) => any;
    }, string, {
        size: "xs" | "sm" | "md";
        type: string;
        as: "input" | "select" | "textarea";
        modelValue: string | number;
    }, {}, string, {}, import("vue").GlobalComponents, import("vue").GlobalDirectives, string, import("vue").ComponentProvideOptions> & import("vue").VNodeProps & import("vue").AllowedComponentProps & import("vue").ComponentCustomProps & (new () => {
        $slots: {
            default?: (props: {}) => any;
        } & {
            suffix?: (props: {}) => any;
        } & {
            action?: (props: {}) => any;
        };
    });
    readonly UiUserAvatar: import("vue").DefineComponent<{
        src?: string;
        name?: string | null;
        size?: "xs" | "sm" | "md" | "lg";
        square?: boolean;
    }, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{
        src?: string;
        name?: string | null;
        size?: "xs" | "sm" | "md" | "lg";
        square?: boolean;
    }> & Readonly<{}>, {
        size: "xs" | "sm" | "md" | "lg";
        square: boolean;
    }, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
};
/**
 * Optional global registration: `app.use(SolarUi)`. Explicit imports are
 * preferred; the plugin exists for prototypes and the catalog.
 */
declare const SolarUi: Plugin;
export default SolarUi;
