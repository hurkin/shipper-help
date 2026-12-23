// Runs haal-ui (the Hurkin Console) for signin.mjs, as app.config.mjs runs
// shipper-ui: nothing in its folder changes, and no service is reached.
import { createRequire } from 'node:module'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, process.env.HAAL_UI || '../../../haal-ui')
const req = createRequire(path.join(root, 'package.json'))
const react = (await import(pathToFileURL(req.resolve('@vitejs/plugin-react')).href)).default

export default {
  root,
  base: '/haal/',
  plugins: [react()],
  envDir: path.join(here, 'empty-env'),
  cacheDir: path.join(here, 'node_modules/.vite-haal'),
  server: { port: 3918, strictPort: true, host: '127.0.0.1' },
}
