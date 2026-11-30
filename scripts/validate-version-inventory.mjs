#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..'))
const inventoryPath = join(repoRoot, 'docs/version-inventory.json')
const inventory = JSON.parse(readFileSync(inventoryPath, 'utf8'))
const failures = []
const versions = inventory.versions
const allowedStatus = new Set(['runtime-verified', 'static-analysis', 'inventory-only'])
const versionPattern = /^\d+\.\d+\.\d+(?:-(?:alpha|beta|rc)\.\d+)?$/
if (!Array.isArray(versions) || versions.length === 0) failures.push('versions must be a non-empty array')
const seen = new Set()
const normalizedNpm = new Set(inventory.sources?.npmVersions ?? [])
const normalizedTags = new Set((inventory.sources?.tagVersions ?? []).map(value => value.replace(/^dsh-v/, '')))
const normalizedReleases = new Set((inventory.sources?.releaseVersions ?? []).map(value => value.replace(/^dsh-v/, '')))
for (const item of versions) {
  if (!item || typeof item.version !== 'string' || !versionPattern.test(item.version)) failures.push('invalid version entry')
  if (seen.has(item.version)) failures.push('duplicate version: ' + item.version)
  seen.add(item.version)
  if (typeof item.npm !== 'boolean' || typeof item.tag !== 'boolean' || typeof item.release !== 'boolean') failures.push(item.version + ': npm/tag/release flags must be boolean')
  if (!item.npm && !item.tag) failures.push(item.version + ': no npm or tag evidence')
  if (!allowedStatus.has(item.guideStatus)) failures.push(item.version + ': invalid guideStatus')
  if (item.release && !item.tag) failures.push(item.version + ': release cannot exist without tag')
  if (item.snapshot !== null && typeof item.snapshot !== 'string') failures.push(item.version + ': snapshot must be null or a path')
  if (item.snapshot !== null && !readdirSync(repoRoot, { withFileTypes: true }).some(entry => entry.isDirectory() && entry.name === item.snapshot)) failures.push(item.version + ': snapshot must name an exact version directory')
  if (item.npm !== normalizedNpm.has(item.version)) failures.push(item.version + ': npm membership differs from recorded source versions')
  if (item.tag !== normalizedTags.has(item.version)) failures.push(item.version + ': tag membership differs from recorded source versions')
  if (item.release !== normalizedReleases.has(item.version)) failures.push(item.version + ': release membership differs from recorded source versions')
  if (item.snapshot !== null) {
    const snapshotDir = join(repoRoot, item.snapshot)
    if (!existsSync(join(snapshotDir, 'dsh-plugin-construction/SKILL.md'))) failures.push(item.version + ': missing dsh-plugin-construction snapshot')
    if (!existsSync(join(snapshotDir, 'dsh-skill-authoring/SKILL.md'))) failures.push(item.version + ': missing dsh-skill-authoring snapshot')
    if (item.guideStatus === 'inventory-only') failures.push(item.version + ': snapshot cannot be inventory-only')
  } else if (item.guideStatus !== 'inventory-only') failures.push(item.version + ': non-inventory status requires snapshot')
}
const dirs = readdirSync(repoRoot, { withFileTypes: true }).filter(entry => entry.isDirectory() && versionPattern.test(entry.name)).map(entry => entry.name)
for (const dir of dirs) {
  if (!seen.has(dir)) failures.push('version directory is missing from inventory: ' + dir)
}
const expectedUnion = new Set([...normalizedNpm, ...normalizedTags])
if (expectedUnion.size !== versions.length || [...expectedUnion].some(version => !seen.has(version))) failures.push('inventory versions do not cover the recorded npm/tag union')
if (inventory.counts.union !== versions.length) failures.push('counts.union does not match versions length')
if (inventory.counts.npm !== versions.filter(item => item.npm).length) failures.push('counts.npm is stale')
if (inventory.counts.tags !== versions.filter(item => item.tag).length) failures.push('counts.tags is stale')
if (inventory.counts.releases !== versions.filter(item => item.release).length) failures.push('counts.releases is stale')
if (failures.length) {
  for (const failure of failures) console.error('FAIL ' + failure)
  process.exit(1)
}
const snapshotCount = new Set(versions.filter(item => item.snapshot !== null).map(item => item.snapshot)).size
console.log('OK version inventory: ' + versions.length + ' versions, ' + snapshotCount + ' guide snapshots, ' + versions.filter(item => item.guideStatus === 'inventory-only').length + ' pending.')
