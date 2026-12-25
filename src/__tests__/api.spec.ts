/// <reference lib="es2024.promise" />

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  ApiError,
  camelToSnake,
  createApiClient,
  snakeToCamel,
} from '../lib/api'

const fetchMock = vi.fn<(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>>()

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  return new Response(JSON.stringify(body), { ...init, headers })
}

function callOf(index = 0) {
  const call = fetchMock.mock.calls[index]
  if (!call) throw new Error(`fetch call ${index} was not made`)
  const [input, init = {}] = call
  return { url: String(input), init, headers: new Headers(init.headers) }
}

describe('api client', () => {
  it('camelizes JSON responses deeply and applies request defaults', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        user_id: 'u_1',
        profile_data: {
          display_name: 'Ada',
          recent_posts: [{ post_id: 7, created_at: '2026-01-02T03:04:05Z' }],
        },
        tag_names: ['solar', 'network'],
        untouched: null,
      }),
    )

    const client = createApiClient({ baseUrl: 'https://api.solian.app/' })
    const body = await client.request<{
      userId: string
      profileData: {
        displayName: string
        recentPosts: Array<{ postId: number; createdAt: string }>
      }
      tagNames: string[]
      untouched: null
    }>('/me')

    expect(body).toEqual({
      userId: 'u_1',
      profileData: {
        displayName: 'Ada',
        recentPosts: [{ postId: 7, createdAt: '2026-01-02T03:04:05Z' }],
      },
      tagNames: ['solar', 'network'],
      untouched: null,
    })

    const { url, init, headers } = callOf()
    expect(url).toBe('https://api.solian.app/me')
    expect(init.method).toBe('GET')
    expect(init.credentials).toBe('include')
    expect(headers.get('Accept')).toBe('application/json')
    expect(init.body).toBeUndefined()
  })

  it('keeps response keys when snakeToCamel is off', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ user_id: 1, nested_key: 'kept' }))

    const client = createApiClient({ snakeToCamel: false })

    await expect(client.request('/raw')).resolves.toEqual({ user_id: 1, nested_key: 'kept' })
  })

  it('passes JSON bodies through and keeps caller headers', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({ ok: true }))
    const client = createApiClient()

    await client.request('/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/merge-patch+json',
        'X-Request-Id': 'req_1',
      },
      body: { title: 'Hello', nested: { keep_key: 'snake stays' } },
    })
    await client.request('/posts', { method: 'POST', body: { title: 'Hi' } })
    await client.request('/raw', { method: 'PUT', body: 'plain text' })

    const first = callOf(0)
    expect(first.init.method).toBe('POST')
    expect(first.headers.get('Content-Type')).toBe('application/merge-patch+json')
    expect(first.headers.get('X-Request-Id')).toBe('req_1')
    expect(JSON.parse(String(first.init.body))).toEqual({
      title: 'Hello',
      nested: { keep_key: 'snake stays' },
    })

    const second = callOf(1)
    expect(second.headers.get('Content-Type')).toBe('application/json')
    expect(JSON.parse(String(second.init.body))).toEqual({ title: 'Hi' })

    const third = callOf(2)
    expect(third.init.body).toBe('plain text')
    expect(third.headers.get('Content-Type')).toBeNull()
  })

  it('returns undefined for empty 204 responses', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }))
    const client = createApiClient()

    await expect(client.request('/posts/1', { method: 'DELETE' })).resolves.toBeUndefined()
  })

  it('builds ApiError from a JSON error body', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        {
          code: 'FORBIDDEN',
          detail: 'Missing drive scope',
          errors: ['drive.read required'],
          meta: { requiredScope: 'drive.read' },
          traceId: 'trace_abc',
        },
        { status: 403, statusText: 'Forbidden' },
      ),
    )
    const client = createApiClient()

    const caught = await client.request('/drive/files').catch((error: unknown) => error)
    expect(caught).toBeInstanceOf(ApiError)
    const error = caught as ApiError
    expect(error.name).toBe('ApiError')
    expect(error.message).toBe('Missing drive scope')
    expect(error.status).toBe(403)
    expect(error.code).toBe('FORBIDDEN')
    expect(error.detail).toBe('Missing drive scope')
    expect(error.traceId).toBe('trace_abc')
    expect(error.errors).toEqual(['drive.read required'])
    expect(error.meta).toEqual({ requiredScope: 'drive.read' })
    expect(error.isUnauthenticated).toBe(false)
    expect(error.hasCode('FORBIDDEN')).toBe(true)
  })

  it('builds ApiError with fallbacks from a non-JSON error body', async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response('<html>Bad Gateway</html>', { status: 502, statusText: 'Bad Gateway' }),
      )
      .mockResolvedValueOnce(new Response('oops', { status: 500 }))
    const client = createApiClient()

    const first = (await client.request('/x').catch((error: unknown) => error)) as ApiError
    expect(first).toBeInstanceOf(ApiError)
    expect(first.status).toBe(502)
    expect(first.code).toBe('HTTP_502')
    expect(first.message).toBe('Bad Gateway')
    expect(first.detail).toBeUndefined()
    expect(first.errors).toBeUndefined()
    expect(first.meta).toBeUndefined()
    expect(first.traceId).toBeUndefined()

    const second = (await client.request('/y').catch((error: unknown) => error)) as ApiError
    expect(second).toBeInstanceOf(ApiError)
    expect(second.status).toBe(500)
    expect(second.code).toBe('HTTP_500')
    expect(second.message).toBe('HTTP 500')
  })

  it('defaults credentials by origin and allows an override', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({ ok: true }))

    await createApiClient().request('/api/me')
    await createApiClient({ baseUrl: `${window.location.origin}/api` }).request('/me')
    await createApiClient({ baseUrl: 'https://api.solian.app' }).request('/me')
    await createApiClient({
      baseUrl: 'https://api.solian.app',
      credentials: 'omit',
    }).request('/me')

    expect(callOf(0).url).toBe('/api/me')
    expect(callOf(0).init.credentials).toBe('same-origin')
    expect(callOf(1).url).toBe(`${window.location.origin}/api/me`)
    expect(callOf(1).init.credentials).toBe('same-origin')
    expect(callOf(2).url).toBe('https://api.solian.app/me')
    expect(callOf(2).init.credentials).toBe('include')
    expect(callOf(3).init.credentials).toBe('omit')
  })

  it('requestForm sends a urlencoded POST and camelizes the reply', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ access_token: 'tok_1', expires_in: 3600 }))
    const client = createApiClient({ baseUrl: 'https://api.solian.app' })

    const body = await client.requestForm<{ accessToken: string; expiresIn: number }>(
      '/oauth/token',
      {
        grant_type: 'authorization_code',
        code: 'a b+c',
      },
    )

    expect(body).toEqual({ accessToken: 'tok_1', expiresIn: 3600 })
    const { url, init, headers } = callOf()
    expect(url).toBe('https://api.solian.app/oauth/token')
    expect(init.method).toBe('POST')
    expect(init.credentials).toBe('include')
    expect(headers.get('Content-Type')).toBe('application/x-www-form-urlencoded')
    expect(headers.get('Accept')).toBe('application/json')
    expect(init.body).toBe('grant_type=authorization_code&code=a+b%2Bc')
  })

  it('requestBlob downloads the binary response', async () => {
    fetchMock.mockResolvedValueOnce(
      new Response('id,name\n1,Ada\n', {
        status: 200,
        headers: { 'Content-Type': 'text/csv' },
      }),
    )
    const client = createApiClient({ baseUrl: 'https://api.solian.app' })

    const blob = await client.requestBlob('/drive/export?format=csv')

    expect(blob).toBeInstanceOf(Blob)
    expect(blob.type).toBe('text/csv')
    await expect(blob.text()).resolves.toBe('id,name\n1,Ada\n')
    const { url, init, headers } = callOf()
    expect(url).toBe('https://api.solian.app/drive/export?format=csv')
    expect(init.method).toBe('GET')
    expect(headers.get('Accept')).toBe('*/*')
  })

  it('requestPage reads X-Total and camelizes items', async () => {
    fetchMock
      .mockResolvedValueOnce(
        jsonResponse(
          [
            { post_id: 1, author_name: 'Ada' },
            { post_id: 2, author_name: 'Grace' },
          ],
          { headers: { 'X-Total': '42' } },
        ),
      )
      .mockResolvedValueOnce(jsonResponse([{ post_id: 3, author_name: 'Alan' }]))
    const client = createApiClient()

    const page = await client.requestPage<{ postId: number; authorName: string }>('/posts')
    expect(page).toEqual({
      data: [
        { postId: 1, authorName: 'Ada' },
        { postId: 2, authorName: 'Grace' },
      ],
      count: 42,
    })

    const fallback = await client.requestPage<{ postId: number; authorName: string }>('/posts')
    expect(fallback).toEqual({
      data: [{ postId: 3, authorName: 'Alan' }],
      count: 1,
    })
  })

  it('shares one onUnauthorized call across concurrent 401s and retries both', async () => {
    const seen: Record<string, number> = {}
    fetchMock.mockImplementation(async (input) => {
      const url = String(input)
      seen[url] = (seen[url] ?? 0) + 1
      if (seen[url] === 1) {
        return jsonResponse(
          { code: 'UNAUTHENTICATED', detail: 'Expired' },
          { status: 401, statusText: 'Unauthorized' },
        )
      }
      return jsonResponse({ url_name: url })
    })

    const gate = Promise.withResolvers<void>()
    setTimeout(() => gate.resolve(), 10)
    const hook = vi.fn(() => gate.promise)
    const client = createApiClient({ onUnauthorized: hook })

    const [first, second] = await Promise.all([
      client.request<{ urlName: string }>('/a'),
      client.request<{ urlName: string }>('/b'),
    ])

    expect(hook).toHaveBeenCalledTimes(1)
    expect(seen).toEqual({ '/a': 2, '/b': 2 })
    expect(first).toEqual({ urlName: '/a' })
    expect(second).toEqual({ urlName: '/b' })
  })

  it('throws the second 401 after a shared unauthorized retry', async () => {
    const seen: Record<string, number> = {}
    fetchMock.mockImplementation(async (input) => {
      const url = String(input)
      seen[url] = (seen[url] ?? 0) + 1
      return jsonResponse(
        {
          code: 'UNAUTHENTICATED',
          detail: seen[url] === 1 ? 'Expired' : 'Still expired',
        },
        { status: 401, statusText: 'Unauthorized' },
      )
    })

    const gate = Promise.withResolvers<void>()
    setTimeout(() => gate.resolve(), 10)
    const hook = vi.fn(() => gate.promise)
    const client = createApiClient({ onUnauthorized: hook })

    const results = await Promise.allSettled([client.request('/a'), client.request('/b')])

    expect(hook).toHaveBeenCalledTimes(1)
    expect(seen).toEqual({ '/a': 2, '/b': 2 })
    for (const result of results) {
      expect(result.status).toBe('rejected')
      if (result.status !== 'rejected') continue
      expect(result.reason).toBeInstanceOf(ApiError)
      const error = result.reason as ApiError
      expect(error.status).toBe(401)
      expect(error.code).toBe('UNAUTHENTICATED')
      expect(error.detail).toBe('Still expired')
    }
  })

  it('attaches default headers per request while letting callers override them', async () => {
    fetchMock.mockImplementation(async () => jsonResponse({ ok: true }))
    const client = createApiClient({
      headers: () => ({ Authorization: 'Bearer default', 'X-Trace': 'trace_1' }),
    })

    await client.request('/me', { headers: { Authorization: 'Bearer override' } })
    await client.requestForm('/token', { grant_type: 'authorization_code' })

    const first = callOf(0)
    expect(first.headers.get('Authorization')).toBe('Bearer override')
    expect(first.headers.get('X-Trace')).toBe('trace_1')
    const second = callOf(1)
    expect(second.headers.get('Authorization')).toBe('Bearer default')
    expect(second.headers.get('Content-Type')).toBe('application/x-www-form-urlencoded')
  })

  it('parses the proxied-upload hint from an error body', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        { error: 'Pool cannot sign', use_proxied_upload: true },
        { status: 400, statusText: 'Bad Request' },
      ),
    )
    const client = createApiClient()
    const caught = (await client.request('/upload').catch((error: unknown) => error)) as ApiError
    expect(caught).toBeInstanceOf(ApiError)
    expect(caught.status).toBe(400)
    expect(caught.useProxiedUpload).toBe(true)
  })

  it('does not call onUnauthorized for non-401 failures', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse(
        { code: 'FORBIDDEN', detail: 'Nope' },
        { status: 403, statusText: 'Forbidden' },
      ),
    )
    const hook = vi.fn()
    const client = createApiClient({ onUnauthorized: hook })

    await expect(client.request('/admin')).rejects.toMatchObject({
      status: 403,
      code: 'FORBIDDEN',
    })
    expect(hook).not.toHaveBeenCalled()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('supports late unauthorized wiring and clearing the hook', async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ code: 'UNAUTHENTICATED' }, { status: 401 }))
      .mockResolvedValueOnce(jsonResponse({ ok: true }))
      .mockResolvedValueOnce(jsonResponse({ code: 'UNAUTHENTICATED' }, { status: 401 }))
    const client = createApiClient()
    const hook = vi.fn()

    client.setOnUnauthorized(hook)
    await expect(client.request('/me')).resolves.toEqual({ ok: true })
    expect(hook).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledTimes(2)

    client.setOnUnauthorized(null)
    await expect(client.request('/me')).rejects.toMatchObject({ status: 401 })
    expect(hook).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  it('converts deep structures with snakeToCamel and camelToSnake', () => {
    expect(
      snakeToCamel({
        user_id: 1,
        nested_values: [{ item_name: 'solar', untouched: null }],
        plain: 3,
      }),
    ).toEqual({
      userId: 1,
      nestedValues: [{ itemName: 'solar', untouched: null }],
      plain: 3,
    })

    expect(
      camelToSnake({
        userId: 1,
        nestedValues: [{ itemName: 'solar', untouched: null }],
        plain: 3,
      }),
    ).toEqual({
      user_id: 1,
      nested_values: [{ item_name: 'solar', untouched: null }],
      plain: 3,
    })
  })
})
