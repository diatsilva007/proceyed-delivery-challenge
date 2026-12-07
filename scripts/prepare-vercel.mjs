import { cp, mkdir, rm } from 'node:fs/promises'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = new URL('../menu-html-js/', import.meta.url)
const target = new URL('../react-app/dist/menu-html-js/', import.meta.url)

process.chdir(root)
await mkdir(new URL('../react-app/dist/', import.meta.url), { recursive: true })
await rm(target, { recursive: true, force: true })
await cp(source, target, {
  recursive: true,
  filter: (entry) =>
    basename(typeof entry === 'string' ? entry : fileURLToPath(entry)) !== '.vite',
})
