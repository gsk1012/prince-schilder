// Zet na `vite build` de gerenderde HTML van de pagina in dist/index.html.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrDir = resolve('dist-ssr')
const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const file = resolve('dist/index.html')
const html = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('root-element niet gevonden in dist/index.html')
const out = html.replace(marker, `<div id="root">${render()}</div>`)
await writeFile(file, out)
await rm(ssrDir, { recursive: true, force: true })
console.log('prerender: tekst in dist/index.html gezet')
