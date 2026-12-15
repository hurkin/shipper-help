// Takes the screenshots in shots.mjs and saves them in docs/assets.
//   npm run shots                 all of them
//   npm run shots -- history cargo   only those whose name has one of these words
//   OUT=/some/folder npm run shots   save somewhere else, to compare first
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { makeMock } from './mock.mjs'
import { NOW } from './data.mjs'
import { shots } from './shots.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const ui = path.resolve(here, process.env.SHIPPER_UI || '../../../shipper-ui')
const out = path.resolve(process.env.OUT || path.join(here, '../../docs/assets'))
const port = Number(process.env.SHOTS_PORT || 3917)
const base = `http://127.0.0.1:${port}/shipper`

// The first Chromium that Playwright has installed, or the one in CHROME.
function browserPath() {
  if (process.env.CHROME) return process.env.CHROME
  const root = path.join(os.homedir(), '.cache/ms-playwright')
  const found = (fs.existsSync(root) ? fs.readdirSync(root) : []).filter((d) => d.startsWith('chromium')).sort().reverse()
    .flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux64/chrome', 'chrome-linux/chrome'].map((f) => path.join(root, d, f)))
    .find((f) => fs.existsSync(f))
  if (!found) throw new Error('No browser found. Run: npx playwright-core install chromium, or set CHROME to a Chrome program.')
  return found
}

const features = fs.readFileSync(path.join(ui, 'src/auth/shp-features.tsv'), 'utf8').split('\n')
  .filter((l) => l && !l.startsWith('#')).map((l) => ({ Mnemonic: l.split('\t')[1], MaxLevel: 2 }))

async function startApp() {
  const vite = path.join(path.dirname(createRequire(path.join(ui, 'package.json')).resolve('vite/package.json')), 'bin/vite.js')
  const app = spawn(process.execPath, [vite, '--config', path.join(here, 'app.config.mjs'), '--configLoader', 'native'], { cwd: here, stdio: ['ignore', 'pipe', 'pipe'] })
  let log = ''
  for (const s of [app.stdout, app.stderr]) s.on('data', (d) => { log += d })
  let gone = false
  app.on('exit', () => { gone = true })
  for (let i = 0; i < 120; i++) {
    if (gone) throw new Error(`The app did not start:\n${log}`)
    if (await fetch(`${base}/`).then((r) => r.ok, () => false)) return app
    await new Promise((r) => setTimeout(r, 500))
  }
  app.kill()
  throw new Error(`The app did not answer:\n${log}`)
}

const only = process.argv.slice(2)
const wanted = shots.filter((s) => !only.length || only.some((w) => s.name.includes(w)))
if (!wanted.length) throw new Error(`No screenshot's name has: ${only.join(', ')}`)
fs.mkdirSync(out, { recursive: true })

const app = await startApp()
const browser = await chromium.launch({ executablePath: browserPath() })
const failed = []
const unanswered = new Set()
try {
  for (const shot of wanted) {
    const mock = makeMock(features)
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800, ...shot.size }, deviceScaleFactor: 1.5, colorScheme: 'light', locale: 'en-US', timezoneId: 'America/Los_Angeles',
    })
    await context.addInitScript(([session, recent]) => {
      sessionStorage.setItem('shipper_session', session)
      if (localStorage.getItem('shipper:recentOpen') == null) localStorage.setItem('shipper:recentOpen', recent)
    }, [JSON.stringify(mock.session), shot.recent ? 'true' : 'false'])
    // Nothing leaves this computer: every other address is answered from the mock.
    await context.route((u) => u.hostname !== '127.0.0.1', (route) => {
      const request = route.request()
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
      let body = null
      try { body = request.postDataJSON() } catch { /* a form or file */ }
      return route.fulfill({ status: 200, headers, contentType: 'application/json', body: JSON.stringify(mock.answer(request.method(), new URL(request.url()), body)) })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    await page.clock.setFixedTime(NOW)
    const problems = []
    page.on('pageerror', (e) => problems.push(e.message.split('\n')[0]))
    const file = path.join(out, `${shot.name}.png`)
    try {
      await page.goto(base + shot.path)
      await shot.take({
        page, file,
        settle: async (ms = 500) => { await page.waitForLoadState('networkidle'); await page.waitForTimeout(ms) },
        // Part of the window, in CSS pixels.
        clip: (x, y, width, height) => page.screenshot({ path: file, clip: { x, y, width, height } }),
      })
      console.log(`ok    ${shot.name}${problems.length ? `  (page errors: ${problems.join(' | ')})` : ''}`)
    } catch (e) {
      failed.push(shot.name)
      console.log(`FAIL  ${shot.name}: ${e.message.split('\n').slice(0, 4).join(' / ')} ${problems.join(' | ')}`)
      if (process.env.DEBUG) await page.screenshot({ path: path.join(process.env.DEBUG, `${shot.name}.fail.png`) }).catch(() => {})
    }
    for (const u of mock.unanswered) unanswered.add(`${shot.name}: ${u}`)
    await context.close()
  }
} finally {
  await browser.close()
  app.kill()
}
if (unanswered.size) console.log(`\nNo made-up data for (shown as empty):\n  ${[...unanswered].join('\n  ')}`)
if (failed.length) { console.log(`\n${failed.length} failed: ${failed.join(', ')}`); process.exitCode = 1 }
