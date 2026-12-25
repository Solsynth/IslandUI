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
  code?: string
  /** Human-readable explanation supplied by the server. */
  detail?: string
  /** Server-side trace identifier for support requests. */
  traceId?: string
  /** Validation or aggregate error messages. */
  errors?: string[]
  /** Extra structured context. */
  meta?: Record<string, unknown>
  /** The server asks the client to retry an upload through the proxy route. */
  useProxiedUpload?: boolean
}

/** A typed failure from a Solar Network API. */
export class ApiError extends Error {
  /** HTTP status of the failed response. */
  readonly status: number
  /** Machine-readable error code from the response body, or `HTTP_<status>`. */
  readonly code: string
  /** Human-readable explanation from the response body when present. */
  readonly detail?: string
  /** Server-side trace identifier when the response carries one. */
  readonly traceId?: string
  /** Validation messages carried by the response body. */
  readonly errors?: string[]
  /** Extra structured context carried by the response body. */
  readonly meta?: Record<string, unknown>
  /** True when the server explicitly asked for the proxied upload fallback. */
  readonly useProxiedUpload: boolean

  constructor(message: string, status: number, init: ApiErrorInit = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = init.code ?? `HTTP_${status}`
    this.detail = init.detail
    this.traceId = init.traceId
    this.errors = init.errors
    this.meta = init.meta
    this.useProxiedUpload = init.useProxiedUpload === true
  }

  /** True when the request failed because the session is missing or expired. */
  get isUnauthenticated(): boolean {
    return this.status === 401
  }

  /** True when this failure carries the given machine code. */
  hasCode(code: string): boolean {
    return this.code === code
  }
}

/** Configuration for a shared API client. */
export interface ApiClientOptions {
  /** API mount without a trailing slash; empty (the default) keeps requests same-origin. */
  baseUrl?: string
  /**
   * Fetch credentials mode. Defaults to `include` when `baseUrl` is
   * cross-origin and `same-origin` otherwise.
   */
  credentials?: RequestCredentials
  /** Convert response JSON keys from snake_case to camelCase. Defaults to true. */
  snakeToCamel?: boolean
  /**
   * Extra headers attached to every request. A function is evaluated per
   * request, so a rotating bearer token is always current. Request-specific
   * headers override these.
   */
  headers?: HeadersInit | (() => HeadersInit)
  /**
   * App-provided session hook: runs once per burst of 401 responses before
   * the refused requests are retried once.
   */
  onUnauthorized?: () => Promise<unknown> | unknown
}

/** Request options accepted by the client; `body` may be a plain JSON value. */
export interface ApiRequestInit extends Omit<RequestInit, 'body'> {
  /** A JSON-serializable value, or any standard fetch body such as text, Blob or FormData. */
  body?: unknown
}

/** One page of a list response. */
export interface ApiPage<T> {
  /** The camelized items in the page. */
  data: T[]
  /** Total item count from the `X-Total` header, or the page length when absent. */
  count: number
}

/** A reusable client for one Solar Network API mount. */
export interface ApiClient {
  /** Sends a request and decodes its JSON response. */
  request<T = unknown>(path: string, init?: ApiRequestInit): Promise<T>
  /** Sends a urlencoded form POST and decodes its JSON response. */
  requestForm<T = unknown>(
    path: string,
    body: Record<string, string>,
    init?: ApiRequestInit,
  ): Promise<T>
  /** Downloads a binary response body. */
  requestBlob(path: string, init?: ApiRequestInit): Promise<Blob>
  /** Sends a request for a paginated list and reads its `X-Total` header. */
  requestPage<T = unknown>(path: string, init?: ApiRequestInit): Promise<ApiPage<T>>
  /** Replaces the 401 hook, or clears it with `null`. */
  setOnUnauthorized(fn: (() => Promise<unknown> | unknown) | null): void
}

type UnauthorizedHandler = () => Promise<unknown> | unknown

const SNAKE_CASE = /_([a-z])/g
const CAMEL_BOUNDARY = /[A-Z]/g

/**
 * Deep key conversion. Only plain objects and arrays are traversed so values
 * such as Date, Blob and FormData keep their identity.
 */
function mapKeys(value: unknown, convert: (key: string) => string): unknown {
  if (Array.isArray(value)) return value.map((entry) => mapKeys(entry, convert))
  if (value === null || typeof value !== 'object') return value
  const prototype = Object.getPrototypeOf(value)
  if (prototype !== Object.prototype && prototype !== null) return value
  const mapped: Record<string, unknown> = {}
  for (const [key, entry] of Object.entries(value)) {
    mapped[convert(key)] = mapKeys(entry, convert)
  }
  return mapped
}

/** Recursively convert snake_case keys in an object or array to camelCase. */
export function snakeToCamel<T = unknown>(value: unknown): T {
  return mapKeys(value, (key) =>
    key.replace(SNAKE_CASE, (_, letter: string) => letter.toUpperCase()),
  ) as T
}

/** Recursively convert camelCase keys in an object or array to snake_case. */
export function camelToSnake<T = unknown>(value: unknown): T {
  return mapKeys(value, (key) =>
    key.replace(CAMEL_BOUNDARY, (letter) => `_${letter.toLowerCase()}`),
  ) as T
}

function nonEmptyString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function parseErrors(value: unknown): string[] | undefined {
  if (Array.isArray(value)) {
    const entries = value.filter((entry): entry is string => typeof entry === 'string')
    return entries.length > 0 ? entries : undefined
  }
  const single = nonEmptyString(value)
  return single ? [single] : undefined
}

/** A response body is consumed as text so empty bodies and non-JSON fallbacks stay simple. */
async function readErrorPayload(response: Response): Promise<unknown> {
  try {
    const text = await response.text()
    if (!text.trim()) return undefined
    return JSON.parse(text) as unknown
  } catch {
    return undefined
  }
}

async function parseError(response: Response): Promise<ApiError> {
  const fallback = response.statusText || `HTTP ${response.status}`
  const payload = await readErrorPayload(response)

  if (typeof payload === 'object' && payload !== null && !Array.isArray(payload)) {
    const body = payload as Record<string, unknown>
    const detail = nonEmptyString(body.detail)
    const message =
      nonEmptyString(body.message) ??
      detail ??
      nonEmptyString(body.error_description) ??
      nonEmptyString(body.error) ??
      fallback
    const meta = body.meta
    return new ApiError(message, response.status, {
      code: nonEmptyString(body.code) ?? nonEmptyString(body.error),
      detail,
      traceId: nonEmptyString(body.traceId) ?? nonEmptyString(body.trace_id),
      errors: parseErrors(body.errors),
      meta:
        typeof meta === 'object' && meta !== null && !Array.isArray(meta)
          ? (meta as Record<string, unknown>)
          : undefined,
      useProxiedUpload: body.use_proxied_upload === true || body.useProxiedUpload === true,
    })
  }

  if (typeof payload === 'string' && payload.trim()) {
    return new ApiError(payload, response.status)
  }

  return new ApiError(fallback, response.status)
}

function isBodyInit(value: unknown): value is BodyInit {
  return (
    typeof value === 'string' ||
    (typeof Blob !== 'undefined' && value instanceof Blob) ||
    (typeof FormData !== 'undefined' && value instanceof FormData) ||
    (typeof URLSearchParams !== 'undefined' && value instanceof URLSearchParams) ||
    value instanceof ArrayBuffer ||
    ArrayBuffer.isView(value) ||
    (typeof ReadableStream !== 'undefined' && value instanceof ReadableStream)
  )
}

function isCrossOrigin(baseUrl: string): boolean {
  if (!baseUrl) return false
  if (typeof window === 'undefined') {
    return baseUrl.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(baseUrl)
  }
  try {
    return new URL(baseUrl, window.location.origin).origin !== window.location.origin
  } catch {
    return baseUrl.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(baseUrl)
  }
}

/**
 * The credentials mode one mount uses when the caller did not choose one:
 * cross-origin mounts need cookies included; same-origin mounts keep the
 * browser default.
 */
export function resolveApiCredentials(
  baseUrl: string,
  explicit?: RequestCredentials,
): RequestCredentials {
  if (explicit) return explicit
  return isCrossOrigin(baseUrl) ? 'include' : 'same-origin'
}

/**
 * Builds a client bound to one API mount. Use one client per deployment and
 * share it across stores and components.
 */
export function createApiClient(options: ApiClientOptions = {}): ApiClient {
  const baseUrl = (options.baseUrl ?? '').trim().replace(/\/+$/, '')
  const camelize = options.snakeToCamel ?? true
  const credentials = resolveApiCredentials(baseUrl, options.credentials)
  const headerOption = options.headers
  let unauthorizedHandler: UnauthorizedHandler | null = options.onUnauthorized ?? null
  let unauthorizedInFlight: Promise<void> | null = null

  function triggerUnauthorized(): Promise<void> {
    if (unauthorizedInFlight) return unauthorizedInFlight
    const handler = unauthorizedHandler
    if (!handler) return Promise.resolve()
    const run = Promise.resolve()
      .then(() => handler())
      .then(
        () => undefined,
        () => undefined,
      )
    const tracked = run.finally(() => {
      if (unauthorizedInFlight === tracked) unauthorizedInFlight = null
    })
    unauthorizedInFlight = tracked
    return tracked
  }

  function applyDefaultHeaders(input: HeadersInit | undefined): Headers {
    const headers = new Headers()
    if (headerOption) {
      const defaults = typeof headerOption === 'function' ? headerOption() : headerOption
      new Headers(defaults).forEach((value, key) => headers.set(key, value))
    }
    if (input) new Headers(input).forEach((value, key) => headers.set(key, value))
    return headers
  }

  async function send(path: string, init: RequestInit): Promise<Response> {
    const url = baseUrl ? `${baseUrl}${path.startsWith('/') ? path : `/${path}`}` : path
    let retried = false
    for (;;) {
      let response: Response
      try {
        response = await fetch(url, init)
      } catch (caught) {
        if (caught instanceof DOMException && caught.name === 'AbortError') throw caught
        const message = caught instanceof Error ? caught.message : 'The network request failed.'
        throw new ApiError(message, 0, { code: 'NETWORK_ERROR' })
      }
      if (response.ok) return response
      const error = await parseError(response)
      if (error.status === 401 && !retried && unauthorizedHandler !== null) {
        retried = true
        await triggerUnauthorized()
        continue
      }
      throw error
    }
  }

  function prepareJsonInit(init: ApiRequestInit | undefined, accept: string): RequestInit {
    const { body, ...rest } = init ?? {}
    const headers = applyDefaultHeaders(rest.headers)
    if (!headers.has('Accept')) headers.set('Accept', accept)
    let preparedBody: BodyInit | undefined
    if (body !== undefined && body !== null) {
      if (isBodyInit(body)) {
        preparedBody = body
      } else {
        preparedBody = JSON.stringify(body)
        if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
      }
    }
    return {
      ...rest,
      method: rest.method ?? 'GET',
      headers,
      credentials: rest.credentials ?? credentials,
      body: preparedBody,
    }
  }

  async function readJson<T>(response: Response): Promise<T> {
    if (response.status === 204 || response.status === 205) return undefined as T
    const text = await response.text()
    if (!text.trim()) return undefined as T
    const payload = JSON.parse(text) as unknown
    return (camelize ? snakeToCamel<T>(payload) : payload) as T
  }

  async function request<T = unknown>(path: string, init?: ApiRequestInit): Promise<T> {
    const response = await send(path, prepareJsonInit(init, 'application/json'))
    return readJson<T>(response)
  }

  async function requestForm<T = unknown>(
    path: string,
    body: Record<string, string>,
    init?: ApiRequestInit,
  ): Promise<T> {
    const { body: _ignored, ...rest } = init ?? {}
    const headers = applyDefaultHeaders(rest.headers)
    if (!headers.has('Accept')) headers.set('Accept', 'application/json')
    headers.set('Content-Type', 'application/x-www-form-urlencoded')
    const response = await send(path, {
      ...rest,
      method: rest.method ?? 'POST',
      headers,
      credentials: rest.credentials ?? credentials,
      body: new URLSearchParams(body).toString(),
    })
    return readJson<T>(response)
  }

  async function requestBlob(path: string, init?: ApiRequestInit): Promise<Blob> {
    const response = await send(path, prepareJsonInit(init, '*/*'))
    return response.blob()
  }

  async function requestPage<T = unknown>(
    path: string,
    init?: ApiRequestInit,
  ): Promise<ApiPage<T>> {
    const response = await send(path, prepareJsonInit(init, 'application/json'))
    const payload = await readJson<T[] | null>(response)
    const data = Array.isArray(payload) ? payload : []
    const header = response.headers.get('X-Total')
    const total = header === null || header.trim() === '' ? Number.NaN : Number(header)
    return { data, count: Number.isFinite(total) ? total : data.length }
  }

  function setOnUnauthorized(fn: UnauthorizedHandler | null): void {
    unauthorizedHandler = fn
  }

  return { request, requestForm, requestBlob, requestPage, setOnUnauthorized }
}
