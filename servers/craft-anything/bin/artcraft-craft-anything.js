#!/usr/bin/env node
'use strict'
// Starts the <App> helper CLI in MCP mode. Generated from scripts/launcher.js by
// scripts/generate.mjs; the four constants below are the only per-server values.
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const APP = 'craft-anything'
const TITLE = 'Craft Anything'
const PKG = '@artcraft-mcp/craft-anything'
const HELP = 'https://craft.wiki/apps/connect-ai/find-your-app/'

function isExecutable(p) {
  try {
    fs.accessSync(p, fs.constants.X_OK)
    return fs.statSync(p).isFile()
  } catch {
    return false
  }
}

function fail(message) {
  process.stderr.write(PKG + ': ' + message + '\n')
  process.exit(1)
}

// Where the helper CLI may be. Two things have to be installed: the macOS app
// itself, and its command line helper.
function resolve() {
  const override = process.env.ART_CRAFT_CLI
  if (override) {
    if (!isExecutable(override)) {
      fail('ART_CRAFT_CLI is set to ' + override + ', which is not an executable file')
    }
    return override
  }
  const candidates = [
    path.join(os.homedir(), '.local', 'bin', APP + '-cli'),
    path.join('/usr/local/bin', APP + '-cli'),
    path.join('/opt/homebrew/bin', APP + '-cli'),
    path.join('/Applications', TITLE + '.app', 'Contents', 'MacOS', APP + '-cli'),
  ]
  for (const candidate of candidates) {
    if (isExecutable(candidate)) return candidate
  }
  fail(
    TITLE + ' CLI not found. This server needs two things installed:\n' +
      '  1. the ' + TITLE + ' app for macOS\n' +
      '  2. its command line helper (' + APP + '-cli), on PATH or in ~/.local/bin\n' +
      'Setup steps: ' + HELP + '\n' +
      'Set ART_CRAFT_CLI to the helper binary to override the lookup.'
  )
}

function main() {
  const command = resolve()
  const args = process.argv.slice(2)
  const child = spawn(command, args.length ? args : ['mcp'], { stdio: 'inherit' })
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.on(signal, () => child.kill(signal))
  }
  child.on('error', (error) => fail('cannot run ' + command + ': ' + error.message))
  child.on('exit', (code, signal) => process.exit(signal ? 1 : code ?? 0))
}

main()
