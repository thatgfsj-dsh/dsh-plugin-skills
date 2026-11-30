#!/usr/bin/env node
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const resolver = join(repoRoot, 'scripts/resolve-version.mjs')
const inventory = JSON.parse(readFileSync(join(repoRoot, 'docs/version-inventory.json'), 'utf8'))
const fixture = mkdtempSync(join(tmpdir(), 'dsh-version-resolver-'))
const fakeRepo = join(fixture, 'repo')
const binDir = join(fixture, 'bin')
const testVersions = [
  { version: '9.1.0-rc.1', npm: true, tag: true, release: true, guideStatus: 'runtime-verified', evidence: 'test', snapshot: '9.1.0-rc.1', sources: {} },
  { version: '9.2.0-alpha.1', npm: true, tag: true, release: true, guideStatus: 'inventory-only', evidence: 'test', snapshot: null, sources: {} },
  { version: '9.3.0-rc.1', npm: true, tag: false, release: false, guideStatus: 'inventory-only', evidence: 'test', snapshot: null, sources: {} },
]
const fakeInventory = { counts: { union: 3, npm: 3, tags: 2, releases: 2 }, versions: testVersions }
try {
  mkdirSync(join(fakeRepo, 'docs'), { recursive: true })
  mkdirSync(join(fakeRepo, '9.1.0-rc.1', 'dsh-plugin-construction'), { recursive: true })
  mkdirSync(join(fakeRepo, '9.1.0-rc.1', 'dsh-skill-authoring'), { recursive: true })
  mkdirSync(binDir, { recursive: true })
  writeFileSync(join(fakeRepo, 'docs/version-inventory.json'), JSON.stringify(fakeInventory))
  writeFileSync(join(fakeRepo, '9.1.0-rc.1/dsh-plugin-construction/SKILL.md'), '---\nname: dsh-plugin-construction\ndescription: test\n---\n')
  writeFileSync(join(fakeRepo, '9.1.0-rc.1/dsh-skill-authoring/SKILL.md'), '---\nname: dsh-skill-authoring\ndescription: test\n---\n')
  const fakeDsh = join(binDir, 'dsh')
  writeFileSync(fakeDsh, '#!/bin/sh\nprintf 9.1.0-rc.1\n', { mode: 0o755 })
  const run = (args, extraEnv = {}) => spawnSync(process.execPath, [resolver, '--repo-root', fakeRepo, ...args], { encoding: 'utf8', env: { ...process.env, ...extraEnv } })
  const exact = run(['--version', '9.1.0-rc.1', '--print', 'path'])
  assert.equal(exact.status, 0, exact.stderr)
  assert.equal(exact.stdout.trim(), join(fakeRepo, '9.1.0-rc.1'))
  const auto = run(['--print', 'version'], { PATH: binDir + ':' + process.env.PATH })
  assert.equal(auto.status, 0, auto.stderr)
  assert.equal(auto.stdout.trim(), '9.1.0-rc.1')
  const pending = run(['--version', '9.2.0-alpha.1'])
  assert.equal(pending.status, 1)
  assert.match(pending.stderr, /No fallback is performed/)
  const unknown = run(['--version', '9.9.9-rc.9'])
  assert.equal(unknown.status, 1)
  assert.match(unknown.stderr, /not in docs\/version-inventory\.json/)
  const actualMapped = inventory.versions.find(item => item.snapshot !== null)
  assert.ok(actualMapped, 'at least one real guide snapshot must be mapped')
  console.log('OK exact, auto-detected, pending and unknown DSH versions are handled safely.')
} finally {
  rmSync(fixture, { recursive: true, force: true })
}
