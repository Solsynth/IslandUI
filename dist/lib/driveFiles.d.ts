/**
 * Drive file presentation helpers: classification, accepted-filter matching,
 * size formatting, picker option normalization, and conversion to the
 * `FileAttachment` shape that `FileImage` / `AttachmentGrid` draw.
 */
import type { DriveFile, DriveFileGroup, DriveFileKind } from '../types/drive';
import type { FileAttachment } from '../types/media';
import type { FilePickerLabels, FilePickerOptions, ResolvedFilePickerOptions } from '../types/picker';
/** Extension of a file name, lowercase and without the dot. */
export declare function driveFileExtension(name: string | null | undefined): string;
/**
 * MIME type for a drive row: explicit object MIME first, then metadata, then
 * a small filename-extension table, then generic octet-stream.
 */
export declare function driveFileMime(file: DriveFile): string;
/** Byte size of a drive file, zero when the server did not report one. */
export declare function driveFileSize(file: DriveFile): number;
/** Broad family of a drive object, used by the picker's acceptance rules. */
export declare function driveFileGroup(file: DriveFile): DriveFileGroup;
/** Display kind for one drive object: its family plus a short English label. */
export declare function driveFileKind(file: DriveFile): DriveFileKind;
/** Humans read bytes in powers of 1024; small sizes keep one decimal place. */
export declare function formatBytes(bytes: number | null | undefined, digits?: number): string;
/** Accepted families for a picker request, with all defaults applied. */
export declare function normalizePickerOptions(options?: FilePickerOptions): ResolvedFilePickerOptions;
/**
 * True when the current view accepts this object. Folders stay navigable in
 * every view, but they are only selectable when the view permits folders;
 * files are checked against each acceptance rule the caller supplied.
 */
export declare function isFileSelectable(file: DriveFile, options: ResolvedFilePickerOptions): boolean;
/** The `accept` attribute for a picker's upload input, derived from its rules. */
export declare function pickerAcceptAttribute(options: ResolvedFilePickerOptions): string;
/** Listing filter that keeps a folder-only view to folders. */
export declare function pickerFolderFilter(options: ResolvedFilePickerOptions): boolean | undefined;
/** True when the file carries a public grant (the marketplace needs this). */
export declare function driveFileIsPublic(file: DriveFile): boolean;
/**
 * Convert a drive row into the shared media reference shape. The id stays
 * authoritative; `resolveFileUrl` / `FileImage` derive the read URL from it.
 */
export declare function toFileAttachment(file: DriveFile): FileAttachment;
/** Localized short kind label for a picker row. */
export declare function localizedKindLabel(group: DriveFileGroup, labels: FilePickerLabels): string;
