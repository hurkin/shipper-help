// Runs shipper-ui for the screenshots without changing anything in its folder:
// its own environment files are not read, the cache is kept here, and both
// service addresses are made up, so nothing can reach a real one.
import { createRequire } from 'node:module'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, process.env.SHIPPER_UI || '../../../shipper-ui')
const req = createRequire(path.join(root, 'package.json'))
const react = (await import(pathToFileURL(req.resolve('@vitejs/plugin-react')).href)).default

export default {
  root,
  base: '/shipper/',
  plugins: [react()],
  envDir: path.join(here, 'empty-env'),
  cacheDir: path.join(here, 'node_modules/.vite-shots'),
  define: {
    __BUILD_VERSION__: '"mock"',
    __BUILD_DATE__: '"2026-12-15T00:00:00Z"',
    'import.meta.env.VITE_HAAL_URL': '"http://haal.invalid"',
  },
  server: { port: Number(process.env.SHOTS_PORT || 3917), strictPort: true, host: '127.0.0.1' },
}
