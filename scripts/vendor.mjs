import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const [mode, manifest, workspace = resolve(import.meta.dirname, '../..')] = process.argv.slice(2)
if (!['check', 'update'].includes(mode) || !manifest) {
  throw new Error('Usage: node scripts/vendor.mjs <check|update> <consumer/vendor-pins.json> [workspace]')
}
const dependencies = JSON.parse(readFileSync(manifest, 'utf8'))
const snapshots = []
for (const [source, { revision, files }] of Object.entries(dependencies)) {
  if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error(`Expected a full commit ID for ${source}`)
  for (const [path, destination] of Object.entries(files)) {
    const bytes = execFileSync('git', ['-C', resolve(workspace, source), 'show', `${revision}:${path}`])
    snapshots.push({ path: resolve(dirname(manifest), destination), bytes })
  }
}

for (const { path, bytes } of snapshots) {
  if (mode === 'update') writeFileSync(path, bytes)
  else if (!readFileSync(path).equals(bytes)) {
    console.error(`Vendor copy differs from its pin: ${path}`)
    process.exitCode = 1
  }
}
