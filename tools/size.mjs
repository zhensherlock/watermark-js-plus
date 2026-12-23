import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { brotliCompressSync, gzipSync } from 'node:zlib'

// Rollup also calls onEnd after onError. Skip that round instead of reporting old files.
const failed = 'node_modules/.cache/rollup-size-failed'
if (process.argv.includes('--error')) {
  mkdirSync('node_modules/.cache', { recursive: true })
  writeFileSync(failed, '')
  process.exit(0)
}
if (process.argv.includes('--watch') && existsSync(failed)) {
  rmSync(failed)
  process.exit(0)
}

const kib = bytes => `${(bytes / 1024).toFixed(2)} KiB`
const rows = []
for (const dir of ['dist', 'dist/ie']) {
  for (const format of ['esm', 'cjs', 'umd', 'iife']) {
    const file = `${dir}/index.${format}.js`
    const minFile = `${dir}/index.${format}.min.js`
    if (!existsSync(file) || !existsSync(minFile)) {
      console.error(`Missing bundle for ${dir}/index.${format}. Run "npm run build" first.`)
      process.exit(1)
    }
    const min = readFileSync(minFile)
    rows.push({
      file,
      raw: kib(statSync(file).size),
      min: kib(min.length),
      gzip: kib(gzipSync(min, { level: 9 }).length),
      brotli: kib(brotliCompressSync(min).length),
    })
  }
}
console.table(rows)
