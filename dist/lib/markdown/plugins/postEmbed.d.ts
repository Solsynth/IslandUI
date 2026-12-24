import type MarkdownIt from 'markdown-it';
/** Rendered markdown split around the inline post previews it contains. */
export type MarkdownSegment = {
    type: 'html';
    html: string;
} | {
    type: 'post';
    id: string;
};
declare function postEmbedPlugin(md: MarkdownIt): void;
/** Split rendered HTML into plain HTML runs and the post embeds between them. */
declare function splitPostEmbeds(html: string): MarkdownSegment[];
export { postEmbedPlugin, splitPostEmbeds };
