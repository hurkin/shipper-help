// Takes the pictures of signing in and of the Hurkin Console (haal-ui), with
// made-up data. Every request is answered here, so nothing signs in anywhere.
//   npm run signin              all of them
//   npm run signin -- approval  only those whose name has the word
//   OUT=/some/folder            save somewhere else, to compare first
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { makeMock } from './mock.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(process.env.OUT || path.join(here, '../../docs/assets'))
const shipperUi = path.resolve(here, process.env.SHIPPER_UI || '../../../shipper-ui')
const haalUi = path.resolve(here, process.env.HAAL_UI || '../../../haal-ui')
const haalApi = path.resolve(here, process.env.HAAL_API || '../../../haal-api')
const SHIPPER = 'http://127.0.0.1:3917/shipper'
const CONSOLE = 'http://127.0.0.1:3918/haal'
const EMAIL = 'jane@example.com'

function browserPath() {
  if (process.env.CHROME) return process.env.CHROME
  const root = path.join(os.homedir(), '.cache/ms-playwright')
  const found = fs.readdirSync(root).filter((d) => d.startsWith('chromium')).sort().reverse()
    .flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux64/chrome', 'chrome-linux/chrome'].map((f) => path.join(root, d, f)))
    .find((f) => fs.existsSync(f))
  if (!found) throw new Error('No browser found. Set CHROME to a Chrome program.')
  return found
}

async function start(ui, config, url) {
  const vite = path.join(path.dirname(createRequire(path.join(ui, 'package.json')).resolve('vite/package.json')), 'bin/vite.js')
  const args = [vite, '--config', path.join(here, config)]
  const major = Number(JSON.parse(fs.readFileSync(path.join(path.dirname(vite), '../package.json'))).version.split('.')[0])
  if (major >= 6) args.push('--configLoader', 'native')
  const app = spawn(process.execPath, args, { cwd: here, stdio: ['ignore', 'pipe', 'pipe'] })
  let log = ''
  for (const s of [app.stdout, app.stderr]) s.on('data', (d) => { log += d })
  for (let i = 0; i < 120; i++) {
    if (app.exitCode != null) break
    if (await fetch(`${url}/`).then((r) => r.ok, () => false)) return app
    await new Promise((r) => setTimeout(r, 500))
  }
  app.kill()
  throw new Error(`${config} did not start:\n${log}`)
}

// ---- Made-up answers

const APPROVAL = [{ ReturnCode: 31, Response: 'New sign-in location. Your password is right, but you need to approve this sign-in. Open the link we emailed to j***@e***.com, choose Approve, then sign in again. If no email arrives, wait 15 minutes and sign in again to get a new one.' }]
const LOCKED = [{ ReturnCode: 29, Response: 'This account is locked after too many failed sign-ins, or a sign-in reported as not yours. Try again in 15 minutes, or reset your password to unlock it now.' }]
const NETWORK = [{ ReturnCode: 29, Response: 'Too many failed sign-ins from your network, by you or someone else on it. Try again in 5 minutes.' }]

const database = (id, name, mnemonic, more) => ({
  InstanceId: id, InstanceName: name, InstanceMnemonic: mnemonic, Mnemonic: mnemonic, IsActive: true,
  ApplicationId: 1, ApplicationName: 'ShipperXL', ApplicationMnemonic: 'SHP', ApplicationURL: 'https://app.shipperxl.com',
  IsDirectOwner: 0, IsAppOwner: 0, isAppOwnerForInstance: false, ...more,
})
const databases = [
  database(1, 'Sample Company', 'SAMPLE', { IsDirectOwner: 1, Environment: 'Production' }),
  database(2, 'Sample Company Test', 'SAMPLET', { Environment: 'Test' }),
]
const user = { userId: 5, fullName: 'Jane Example', email: EMAIL, isActive: true, isValidated: true, isSysAdmin: false, isAppAdmin: false, isInstanceAdmin: true, isSHPAppOwner: false }
const roles = ['Accounting', 'Mobile Scanner', 'Sales', 'Warehouse'].map((RoleName, i) => ({ InstanceRoleId: i + 1, RoleName }))
const KEY = '00000000example0000000000example'
const people = [
  { UserId: 5, FullName: 'Jane Example', Email: EMAIL, IsActive: true, Roles: ['Accounting', 'Sales'], RoleIds: [1, 3] },
  { UserId: 6, FullName: 'Sam Sample', Email: 'sam@example.com', IsActive: true, Roles: ['Warehouse'], RoleIds: [4] },
]
const licenses = [
  { InstanceLicenseId: 1, InstanceLicenseKey: '00000000sample00000000000sample0', ReferenceNumber: 'SAMPLE', LicenseTypeId: 1, LicenseTypeMnemonic: 'DB', EditionDescription: 'Pro', IsActive: true },
  { InstanceLicenseId: 2, InstanceLicenseKey: KEY, LicenseTypeId: 2, LicenseTypeMnemonic: 'APIKEY', UserId: 6, UserEmail: 'sam@example.com', IsActive: true },
]
const consoleApi = [
  [/^\/api\/hmc\/user\/instances/i, []],
  [/^\/api\/ui\/(dashboard|user)\/instances/, databases],
  [/^\/api\/ui\/me/, user],
  [/^\/api\/admin\/instance\/1$/, databases[0]],
  [/\/licenses$/, { licenses, licenseRoles: [], users: people }],
  [/\/license-types$/, [{ LicenseTypeId: 1, Description: 'Database', Mnemonic: 'DB' }, { LicenseTypeId: 2, Description: 'API Key', Mnemonic: 'APIKEY', RequireUser: true }]],
  [/\/instance\/1\/roles$/, roles],
  [/\/instance\/1\/users$/, people],
]

// ---- The pages HAAL sends itself, from haal-api's own template and words
// (login_guard._approval_email and app._approval_page).

const details = [['Account', EMAIL], ['When', '2026-12-23 17:05 UTC'], ['Where', 'US, 203.0.113.25'], ['App', 'Shipper SAMPLE'],
  ['Device', 'app.shipperxl.com'], ['Browser', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36']]
const approvalPage = () => fs.readFileSync(path.join(haalApi, 'login_approve.html'), 'utf8')
  .replaceAll('{{title}}', 'Approve Sign-in')
  .replace('{{message}}', `<p>Someone signed in with your password, and it doesn't look like your usual sign-ins. Was it you?</p>
    <dl>${details.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>
    <p><strong>Approve</strong>: then go back and sign in again.</p>
    <p><strong>This Wasn't Me</strong>: we'll sign your account out everywhere and lock it for a while, and you'll need to reset your password.</p>`)
  .replace('{{form}}', '<form><button class="approve">Approve</button><button class="deny">This Wasn&#39;t Me</button></form>')

const approvalEmail = () => `<!DOCTYPE html><style>
  body{margin:0;font:15px/1.5 Roboto,'Segoe UI',Arial,sans-serif;color:#222;background:#fff}
  #mail{width:700px;box-sizing:border-box;border:1px solid #ccd3da;padding:22px 26px}
  h1{font-size:20px;margin:0 0 4px;font-weight:600} .to{color:#667;font-size:13px;border-bottom:1px solid #e3e7eb;padding-bottom:12px;margin-bottom:14px}
  pre{font:inherit;white-space:pre-wrap;margin:0;overflow-wrap:anywhere} a{color:#1565c0}</style>
  <div id="mail"><h1>Approve your Shipper sign-in</h1><div class="to">To: ${EMAIL}</div><pre>Someone just signed in to Shipper as ${EMAIL} with the right password. It doesn't look like your usual sign-ins, so we're holding it until you approve it.

  When:     2026-12-23 17:05 UTC
  Where:    US, 203.0.113.25
  App:      Shipper (SAMPLE)
  Device:   app.shipperxl.com
  Browser:  Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36

If this was you:
  1. Open this link within 15 minutes, on any device, and choose Approve:
     <a>https://app.shipperxl.com/api/login/approve/…</a>
  2. Go back to Shipper and sign in again.

If this wasn't you, someone else knows your password. Open the link above and choose This Wasn't Me, which signs the account out everywhere and locks it for a while. Then reset your password with "Reset your password" on the sign-in page.</pre></div>`

// ---- The pictures

async function shipperSignIn({ page, file }) {
  await page.goto(`${SHIPPER}/login`)
  await page.getByLabel('Email').fill(EMAIL)
  await page.getByRole('button', { name: 'Next' }).click()
  await page.getByLabel('Password').fill('not-a-password')
  await page.getByRole('button', { name: 'Sign In', exact: true }).click()
  await page.locator('.MuiAlertTitle-root').waitFor()
  // The beta notice goes from the page with 2026.4h.
  await page.evaluate(() => document.querySelectorAll('.MuiAlert-root').forEach((a) => { if (/in beta/.test(a.textContent)) a.remove() }))
  await page.waitForTimeout(400)
  await page.locator('.MuiPaper-elevation3').screenshot({ path: file })
}

const shots = [
  { name: 'signin-approval-needed', session: APPROVAL, status: 401, take: shipperSignIn },
  { name: 'signin-locked', session: LOCKED, status: 429, take: shipperSignIn },
  { name: 'signin-network-paused', session: NETWORK, status: 429, take: shipperSignIn },
  {
    name: 'signin-sso', sso: true,
    take: async ({ page, file }) => {
      await page.goto(`${SHIPPER}/login`)
      await page.getByLabel('Email').fill(EMAIL)
      await page.getByRole('button', { name: 'Next' }).click()
      await page.getByRole('button', { name: 'Sign In with SSO' }).waitFor()
      await page.evaluate(() => document.activeElement.blur())
      await page.waitForTimeout(400)
      await page.locator('.MuiPaper-elevation3').screenshot({ path: file })
    },
  },
  { name: 'signin-approval-email', take: async ({ page, file }) => { await page.setContent(approvalEmail()); await page.locator('#mail').screenshot({ path: file }) } },
  { name: 'signin-approval-page', take: async ({ page, file }) => { await page.setContent(approvalPage()); const b = await page.locator('.container').boundingBox(); await page.screenshot({ path: file, clip: { x: b.x - 24, y: b.y - 24, width: b.width + 48, height: b.height + 48 } }) } },
  {
    name: 'web-manage-users', signedIn: 'shipper', size: { width: 1100, height: 700 },
    take: async ({ page, file }) => {
      await page.goto(`${SHIPPER}/dashboard`)
      await page.getByText('user@example.com').click()
      await page.getByRole('menuitem', { name: /Manage Users/ }).hover()
      await page.waitForTimeout(500)
      const b = await page.locator('.MuiMenu-paper').boundingBox()
      await page.screenshot({ path: file, clip: { x: b.x - 40, y: 0, width: 1100 - b.x + 40, height: b.y + b.height + 16 } })
    },
  },
  {
    name: 'console-dashboard', signedIn: 'console', size: { width: 1300, height: 430 },
    take: async ({ page, file }) => { await page.goto(`${CONSOLE}/dashboard`); await page.getByText('Open ShipperXL').first().waitFor(); await page.waitForTimeout(400); await page.screenshot({ path: file }) },
  },
  {
    name: 'console-new-database', signedIn: 'console', size: { width: 1040, height: 480 },
    take: async ({ page, file }) => { await page.goto(`${CONSOLE}/request-database`); await page.getByLabel('Company Name').fill('Sample Company'); await page.waitForTimeout(400); await page.screenshot({ path: file }) },
  },
  {
    name: 'console-licenses', signedIn: 'console', size: { width: 1400, height: 440 },
    take: async ({ page, file }) => { await page.goto(`${CONSOLE}/instance/1`); await page.getByRole('tab', { name: 'Licenses' }).click(); await page.getByText('sam@example.com').waitFor(); await page.mouse.move(5, 5); await page.waitForTimeout(500); await page.screenshot({ path: file }) },
  },
  {
    name: 'console-add-api-key', signedIn: 'console', size: { width: 1100, height: 800 },
    take: async ({ page, file }) => {
      await page.goto(`${CONSOLE}/instance/1`)
      await page.getByRole('tab', { name: 'Licenses' }).click()
      await page.getByRole('button', { name: 'Add API Key' }).click()
      await page.getByRole('textbox', { name: 'License Key' }).fill(KEY)
      await page.getByRole('combobox', { name: 'User' }).selectOption('5')
      await page.evaluate(() => document.activeElement.blur())
      await page.waitForTimeout(500)
      await page.locator('.MuiDialog-paper').screenshot({ path: file })
    },
  },
  {
    name: 'console-add-user', signedIn: 'console', size: { width: 1100, height: 700 },
    take: async ({ page, file }) => {
      await page.goto(`${CONSOLE}/instance/1`)
      await page.getByRole('tab', { name: 'Users', exact: true }).click()
      await page.getByRole('button', { name: 'Add User' }).click()
      await page.getByLabel('User Email').fill('alex@example.com')
      await page.getByLabel('Warehouse').check()
      await page.evaluate(() => document.activeElement.blur())
      await page.waitForTimeout(500)
      await page.locator('.MuiDialog-paper').screenshot({ path: file })
    },
  },
]

const only = process.argv.slice(2)
const wanted = shots.filter((s) => !only.length || only.some((w) => s.name.includes(w)))
const features = fs.readFileSync(path.join(shipperUi, 'src/auth/shp-features.tsv'), 'utf8').split('\n')
  .filter((l) => l && !l.startsWith('#')).map((l) => ({ Mnemonic: l.split('\t')[1], MaxLevel: 2 }))
fs.mkdirSync(out, { recursive: true })

const apps = []
let browser
try {
  apps.push(await start(shipperUi, 'app.config.mjs', SHIPPER))
  apps.push(await start(haalUi, 'haal.config.mjs', CONSOLE))
  browser = await chromium.launch({ executablePath: browserPath() })
  for (const shot of wanted) {
    const mock = makeMock(features)
    const context = await browser.newContext({ viewport: { width: 1000, height: 900, ...shot.size }, deviceScaleFactor: 1.5, locale: 'en-US', timezoneId: 'America/Los_Angeles' })
    if (shot.signedIn === 'shipper') await context.addInitScript((s) => sessionStorage.setItem('shipper_session', s), JSON.stringify({ ...mock.session, InstanceId: 1 }))
    if (shot.signedIn === 'console') await context.addInitScript((u) => { sessionStorage.setItem('haal_session', '{"SessionId":"sample"}'); sessionStorage.setItem('haal_user', u) }, JSON.stringify(user))
    await context.route((u) => u.hostname !== '127.0.0.1' || (u.port === '3918' && u.pathname.startsWith('/api/')), (route) => {
      const request = route.request()
      const url = new URL(request.url())
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
      const send = (body, status = 200) => route.fulfill({ status, headers, contentType: 'application/json', body: JSON.stringify(body) })
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
      if (url.port === '3918') return send(consoleApi.find(([p]) => p.test(url.pathname))?.[1] ?? [])
      if (/\/user\/instances$/.test(url.pathname)) return send([{ InstanceMnemonic: 'SAMPLE', InstanceName: 'Sample Company', IsLastInstance: true, IsSingleSignOn: Boolean(shot.sso) }])
      if (shot.session && /\/session$/.test(url.pathname)) return send(shot.session, shot.status)
      let body = null
      try { body = request.postDataJSON() } catch { /* a form or file */ }
      return send(mock.answer(request.method(), url, body))
    })
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    try {
      await shot.take({ page, file: path.join(out, `${shot.name}.png`) })
      console.log(`ok    ${shot.name}`)
    } catch (e) {
      process.exitCode = 1
      console.log(`FAIL  ${shot.name}: ${e.message.split('\n').slice(0, 5).join(' / ')}`)
      if (process.env.DEBUG) await page.screenshot({ path: path.join(process.env.DEBUG, `${shot.name}.fail.png`) }).catch(() => {})
    }
    await context.close()
  }
} finally {
  await browser?.close()
  for (const app of apps) app.kill()
}
