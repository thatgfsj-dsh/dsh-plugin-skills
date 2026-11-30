#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

function usage() {
  console.error('usage: resolve-version.mjs --repo-root <path> [--version <version>] [--print path|status|version]')
  process.exit(2)
}

const args = process.argv.slice(2)
let repoRoot
let requested
let print = 'path'
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--repo-root') repoRoot = args[++i]
  else if (args[i] === '--version') requested = args[++i]
  else if (args[i] === '--print') print = args[++i]
  else usage()
}
if (!repoRoot || !['path', 'status', 'version'].includes(print)) usage()
repoRoot = resolve(repoRoot)
const inventoryPath = join(repoRoot, 'docs/version-inventory.json')
const inventory = JSON.parse(readFileSync(inventoryPath, 'utf8'))
let version = requested
if (!version) {
  try {
    version = execFileSync('dsh', ['--version'], { encoding: 'utf8' }).trim().replace(/^v/, '')
  } catch {
    console.error('cannot detect dsh runtime; pass --version <exact-version>')
    process.exit(1)
  }
}
const entry = inventory.versions.find(item => item.version === version)
if (!entry) {
  console.error('DSH version is not in docs/version-inventory.json: ' + version)
  console.error('Run the version inventory update before adding a guide.')
  process.exit(1)
}
if (entry.snapshot === null) {
  const available = inventory.versions.filter(item => item.snapshot !== null).map(item => item.version).join(', ')
  console.error('DSH version ' + version + ' is inventoried but has no compatible guide snapshot.')
  console.error('No fallback is performed because adjacent DSH versions may change plugin contracts.')
  console.error('Available guide snapshots: ' + available)
  process.exit(1)
}
const snapshotPath = join(repoRoot, entry.snapshot)
if (!existsSync(join(snapshotPath, 'dsh-plugin-construction/SKILL.md')) || !existsSync(join(snapshotPath, 'dsh-skill-authoring/SKILL.md'))) {
  console.error('inventory points to an incomplete guide snapshot: ' + entry.snapshot)
  process.exit(1)
}
if (print === 'path') process.stdout.write(snapshotPath + '\n')
else if (print === 'status') process.stdout.write(entry.guideStatus + '\n')
else process.stdout.write(version + '\n')
