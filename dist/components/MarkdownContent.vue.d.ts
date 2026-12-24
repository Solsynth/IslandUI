import { type Component } from 'vue';
type __VLS_Props = {
    /** Markdown source rendered into formatted content. */
    content: string;
    /**
     * Render a paragraph holding nothing but a Solar Network post link as an
     * inline post preview instead of a link. Off by default: feed cards and
     * reply previews render through this component, where a card inside a
     * card reads wrong.
     */
    embedPosts?: boolean;
    /**
     * Component that renders a post preview. Receives the post id as a
     * `postId` prop. Without it, the post URL renders as a plain link so the
     * reference is not lost.
     */
    postEmbed?: Component;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    embedPosts: boolean;
    postEmbed: Component;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
