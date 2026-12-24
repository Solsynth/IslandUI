import MarkdownIt from 'markdown-it';
import type { MarkdownSegment } from './plugins/postEmbed';
declare const md: MarkdownIt;
export { md };
export type { MarkdownSegment };
export interface MarkdownRenderOptions {
    /**
     * Render a paragraph holding nothing but a Solar Network post link as an inline post
     * preview instead of a link. Off by default: feed cards and reply previews
     * render through this same function, where a card inside a card reads wrong.
     */
    embedPosts?: boolean;
}
export declare function renderMarkdown(content: string, options?: MarkdownRenderOptions): string;
/**
 * Rendered markdown split into plain HTML runs and the inline post previews
 * between them. `MarkdownContent` is the component that turns these back into
 * DOM, mounting a real `<PostEmbed>` where a preview belongs.
 */
export declare function renderMarkdownSegments(content: string): MarkdownSegment[];
