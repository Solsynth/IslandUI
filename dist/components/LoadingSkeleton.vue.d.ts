/**
 * Loading placeholder: the shape of the content that is about to render.
 *
 * A surface that has not resolved yet shows the same row height, column count
 * and spacing as its loaded state, so a reader sees that something is arriving
 * instead of a page that looks broken, and the real content lands where the
 * placeholder was. Bars are `aria-hidden` and carry no text, so assistive
 * technology never reads a placeholder row as content. The sweep is one
 * opacity animation that the reduced-motion rule neutralizes.
 *
 * `variant="columns"` is a table: one bar per column, split by the supplied
 * width ratios. `variant="rows"` is a list row: a title and chip, then two
 * body lines. `variant="feed"` is a card: avatar tile plus three lines.
 */
type __VLS_Props = {
    /** Row count. */
    rows?: number;
    /** Flex width ratios per column, e.g. `[3, 2, 1]`. */
    columns?: number[];
    /** Bar height utility for body rows. */
    height?: string;
    /** Draw tonal row bars, matching `table.ledger`. */
    rules?: boolean;
    /** Show a header row of shorter bars above the body rows. */
    header?: boolean;
    /** Shape to draw: table columns, list rows, or feed cards. */
    variant?: 'columns' | 'rows' | 'feed';
    /** Center the placeholder inside a min-height box. */
    compact?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    header: boolean;
    height: string;
    variant: "columns" | "rows" | "feed";
    columns: number[];
    rows: number;
    rules: boolean;
    compact: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
