import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'

// Test the actual published paths and linked files, not Vite's development fallback.
for (const path of [
  'index.html',
  'projektid/slotid/index.html',
  'api/credits/approve/index.html',
]) {
  const html = readFileSync(resolve('dist', path), 'utf8')
  for (const [, asset] of html.matchAll(
    /(?:src|href)="(\/(?:assets\/[^"?#]+|favicon\.svg|legacy-credit-approval\.js))"/g,
  )) {
    assert.ok(
      existsSync(resolve('dist', asset.slice(1))),
      `Missing asset ${asset} in ${path}`,
    )
  }
}

const script = readFileSync('dist/legacy-credit-approval.js', 'utf8')
const key = 'a'.repeat(64)
for (const search of [
  `?key=${key}`,
  `?key=${key}&next=https%3A%2F%2Fexample.com`,
  '',
]) {
  let destination
  runInNewContext(script, {
    URL,
    window: {
      location: {
        search,
        replace(value) {
          destination = new URL(value)
        },
      },
    },
  })
  assert.equal(destination.origin, 'https://snowbonanza.krismas.dev')
  assert.equal(destination.pathname, '/api/credits/approve')
  assert.equal(destination.search, search)
}
console.log(
  'Production pages, asset references, and legacy approval redirects verified.',
)

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})
try {
  const { default: Portfolio } = await server.ssrLoadModule('/src/App.vue')
  const { default: SlotGames } = await server.ssrLoadModule(
    '/src/components/SlotGames.vue',
  )
  const { games } = await server.ssrLoadModule('/src/data/games.ts')
  const portfolioHtml = await renderToString(createSSRApp(Portfolio))
  const gamesHtml = await renderToString(createSSRApp(SlotGames))
  assert.ok(
    portfolioHtml.includes('href="/projektid/slotid/"'),
    'Portfolio must link to the collection',
  )
  assert.ok(
    gamesHtml.includes('href="/"'),
    'Collection must link back to the portfolio',
  )
  assert.equal(
    new Set(games.map((game) => game.playUrl)).size,
    games.length,
    'Duplicate game links',
  )
  for (const game of games) {
    const url = new URL(game.playUrl)
    assert.equal(url.protocol, 'https:')
    assert.ok(
      url.hostname.endsWith('.krismas.dev'),
      'Games must use their final krismas.dev subdomains',
    )
    assert.ok(game.author.trim(), 'Every game needs its creator credited')
    assert.ok(
      gamesHtml.includes(`href="${game.playUrl}"`),
      `Missing play link for ${game.name}`,
    )
  }
  console.log(
    'Rendered portfolio navigation, game links, and creator credits verified.',
  )
} finally {
  await server.close()
}
