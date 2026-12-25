import assert from 'node:assert/strict'
import { after, afterEach, before, test } from 'node:test'
import { createServer } from 'vite'

let server
let tmdb
const originalFetch = globalThis.fetch

before(async () => {
  process.env.VITE_TMDB_TOKEN = 'test-token'
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
  tmdb = await server.ssrLoadModule('/src/services/tmdb.ts')
})

afterEach(() => {
  globalThis.fetch = originalFetch
})

after(async () => {
  await server?.close()
  delete process.env.VITE_TMDB_TOKEN
})

test('search maps movies and series, excludes people, and sends the requested page', async () => {
  globalThis.fetch = async (url, options) => {
    const request = new URL(url)
    assert.equal(request.pathname, '/3/search/multi')
    assert.equal(request.searchParams.get('query'), 'Star & Wars')
    assert.equal(request.searchParams.get('page'), '2')
    assert.equal(request.searchParams.get('language'), 'es-ES')
    assert.equal(options.headers.Authorization, 'Bearer test-token')
    return Response.json({
      total_pages: 2,
      results: [
        { id: 1, media_type: 'movie', title: 'Movie', poster_path: '/movie.jpg' },
        { id: 2, media_type: 'tv', name: 'Series', poster_path: null },
        { id: 3, media_type: 'person', name: 'Person' },
      ],
    })
  }

  assert.deepEqual(await tmdb.searchTitles('Star & Wars', 2), {
    totalPages: 2,
    titles: [
      { tmdbId: 1, type: 'movie', title: 'Movie', poster: '/movie.jpg' },
      { tmdbId: 2, type: 'tv', title: 'Series', poster: null },
    ],
  })
})

test('title details use the correct endpoint and series name', async () => {
  globalThis.fetch = async (url) => {
    assert.equal(new URL(url).pathname, '/3/tv/42')
    return Response.json({ id: 42, name: 'Series', poster_path: null })
  }

  assert.deepEqual(await tmdb.getTitle({ tmdbId: 42, type: 'tv' }), {
    tmdbId: 42, type: 'tv', title: 'Series', poster: null,
  })
})

test('API failures and malformed responses are reported', async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 })
  await assert.rejects(tmdb.searchTitles('test', 1), /500/)

  globalThis.fetch = async () => Response.json({
    total_pages: 1, results: [{ id: 1, media_type: 'movie', poster_path: null }],
  })
  await assert.rejects(tmdb.searchTitles('test', 1), /título válido/)
})
