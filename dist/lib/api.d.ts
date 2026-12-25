/**
 * Shared Solar Network API client.
 *
 * One factory builds a client for a single API mount: requests carry the
 * session cookie with the right credentials mode, JSON responses are
 * normalized from snake_case to camelCase, and failures surface as
 * {@link ApiError}. A 401 response calls the app's session hook once across
 * every concurrent failure and then retries the original request once.
 */
/** Optional fields parsed from an API error response body. */
export interface ApiErrorInit {
    /** Machine-readable error code; the constructor falls back to `HTTP_<status>`. */
    code?: string;
    /** Human-readable explanation supplied by the server. */
    detail?: string;
    /** Server-side trace identifier for support requests. */
    traceId?: string;
    /** Validation or aggregate error messages. */
    errors?: string[];
    /** Extra structured context. */
    meta?: Record<string, unknown>;
    /** The server asks the client to retry an upload through the proxy route. */
    useProxiedUpload?: boolean;
}
/** A typed failure from a Solar Network API. */
export declare class ApiError extends Error {
    /** HTTP status of the failed response. */
    readonly status: number;
    /** Machine-readable error code from the response body, or `HTTP_<status>`. */
    readonly code: string;
    /** Human-readable explanation from the response body when present. */
    readonly detail?: string;
    /** Server-side trace identifier when the response carries one. */
    readonly traceId?: string;
    /** Validation messages carried by the response body. */
    readonly errors?: string[];
    /** Extra structured context carried by the response body. */
    readonly meta?: Record<string, unknown>;
    /** True when the server explicitly asked for the proxied upload fallback. */
    readonly useProxiedUpload: boolean;
    constructor(message: string, status: number, init?: ApiErrorInit);
    /** True when the request failed because the session is missing or expired. */
    get isUnauthenticated(): boolean;
    /** True when this failure carries the given machine code. */
    hasCode(code: string): boolean;
}
/** Configuration for a shared API client. */
export interface ApiClientOptions {
    /** API mount without a trailing slash; empty (the default) keeps requests same-origin. */
    baseUrl?: string;
    /**
     * Fetch credentials mode. Defaults to `include` when `baseUrl` is
     * cross-origin and `same-origin` otherwise.
     */
    credentials?: RequestCredentials;
    /** Convert response JSON keys from snake_case to camelCase. Defaults to true. */
    snakeToCamel?: boolean;
    /**
     * Extra headers attached to every request. A function is evaluated per
     * request, so a rotating bearer token is always current. Request-specific
     * headers override these.
     */
    headers?: HeadersInit | (() => HeadersInit);
    /**
     * App-provided session hook: runs once per burst of 401 responses before
     * the refused requests are retried once.
     */
    onUnauthorized?: () => Promise<unknown> | unknown;
}
/** Request options accepted by the client; `body` may be a plain JSON value. */
export interface ApiRequestInit extends Omit<RequestInit, 'body'> {
    /** A JSON-serializable value, or any standard fetch body such as text, Blob or FormData. */
    body?: unknown;
}
/** One page of a list response. */
export interface ApiPage<T> {
    /** The camelized items in the page. */
    data: T[];
    /** Total item count from the `X-Total` header, or the page length when absent. */
    count: number;
}
/** A reusable client for one Solar Network API mount. */
export interface ApiClient {
    /** Sends a request and decodes its JSON response. */
    request<T = unknown>(path: string, init?: ApiRequestInit): Promise<T>;
    /** Sends a urlencoded form POST and decodes its JSON response. */
    requestForm<T = unknown>(path: string, body: Record<string, string>, init?: ApiRequestInit): Promise<T>;
    /** Downloads a binary response body. */
    requestBlob(path: string, init?: ApiRequestInit): Promise<Blob>;
    /** Sends a request for a paginated list and reads its `X-Total` header. */
    requestPage<T = unknown>(path: string, init?: ApiRequestInit): Promise<ApiPage<T>>;
    /** Replaces the 401 hook, or clears it with `null`. */
    setOnUnauthorized(fn: (() => Promise<unknown> | unknown) | null): void;
}
/** Recursively convert snake_case keys in an object or array to camelCase. */
export declare function snakeToCamel<T = unknown>(value: unknown): T;
/** Recursively convert camelCase keys in an object or array to snake_case. */
export declare function camelToSnake<T = unknown>(value: unknown): T;
/**
 * The credentials mode one mount uses when the caller did not choose one:
 * cross-origin mounts need cookies included; same-origin mounts keep the
 * browser default.
 */
export declare function resolveApiCredentials(baseUrl: string, explicit?: RequestCredentials): RequestCredentials;
/**
 * Builds a client bound to one API mount. Use one client per deployment and
 * share it across stores and components.
 */
export declare function createApiClient(options?: ApiClientOptions): ApiClient;
