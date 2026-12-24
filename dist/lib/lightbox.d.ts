import type { FileAttachment } from '../types/media';
/**
 * App-wide lightbox state. One store per page: `open()` replaces the media
 * list and jumps to `index`, `setCurrentIndex()` steps within it, and `close()`
 * hides the viewer while keeping the list so a closing animation can still
 * paint its current slide.
 */
export declare function useLightbox(): {
    state: {
        readonly isOpen: boolean;
        readonly attachments: readonly {
            readonly id: string;
            readonly name: string;
            readonly url?: string | null | undefined;
            readonly mimeType: string;
            readonly hasCompression?: boolean | undefined;
            readonly hasThumbnail?: boolean | undefined;
            readonly fileMeta: {
                readonly [x: string]: Readonly<unknown>;
            };
        }[];
        readonly currentIndex: number;
    };
    open: (attachments: FileAttachment[], index?: number) => void;
    close: () => void;
    setCurrentIndex: (index: number) => void;
};
