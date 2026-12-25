/**
 * The native drive transport for Island UI: listing, breadcrumbs and uploads
 * talk straight to the Solar Network drive API instead of a picker iframe.
 *
 * One `createDriveClient()` call binds a client to a drive API mount. The
 * default mount follows `configureIsland({ driveBaseUrl })` as
 * `${driveBaseUrl}/drive` (for example `https://api.solian.app/drive`). A
 * deployment whose drive shares the app's origin and `/api` mount passes
 * `baseUrl: '/api'` instead.
 */
import { type ApiClientOptions } from './api';
import type { DriveClient, DriveFile, DriveUploadOptions } from '../types/drive';
/** The drive API mount derived from `configureIsland()`, without a trailing slash. */
export declare function getDriveApiBase(): string;
/** Options for `createDriveClient`. `baseUrl` names the drive API mount. */
export interface DriveClientOptions extends Omit<ApiClientOptions, 'baseUrl'> {
    /**
     * Drive API mount without a trailing slash. Defaults to
     * `${driveBaseUrl}/drive`; pass `/api` for a same-origin DysonFS master.
     */
    baseUrl?: string;
}
/**
 * Builds a native drive client for pickers and uploads. Use one client per
 * deployment and pass it to `FilePicker` and `FileUpload` through `client`.
 */
export declare function createDriveClient(options?: DriveClientOptions): DriveClient;
/** Upload a file through a client, throwing the same `ApiError` typing on failure. */
export declare function uploadDriveFile(client: DriveClient, file: File, options?: DriveUploadOptions): Promise<DriveFile>;
