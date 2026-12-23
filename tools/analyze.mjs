import { execFileSync } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { rollup } from 'rollup'
import { loadConfigFile } from 'rollup/loadConfigFile'

async function loadVisualizer(directory) {
  // Keep npm and ESM package resolution inside the temporary project.
  await writeFile(join(directory, 'package.json'), '{"private":true}')
  const args = [
    'install',
    '--ignore-scripts',
    '--no-save',
    '--no-package-lock',
    '--no-audit',
    '--no-fund',
    '--prefer-offline',
    'rollup-plugin-visualizer@7.3.0',
  ]
  const npm = process.env.npm_execpath
  execFileSync(npm ? process.execPath : 'npm', npm ? [npm, ...args] : args, { cwd: directory, stdio: 'inherit' })

  const loader = join(directory, 'visualizer.mjs')
  await writeFile(loader, 'export { visualizer } from "rollup-plugin-visualizer"\n')
  return import(pathToFileURL(loader))
}

async function analyze(configs, visualizer, file, name) {
  const matches = output => output.file && resolve(output.file) === resolve(file)
  const config = configs.find(config => config.output.some(matches))
  if (!config) throw new Error(`No Rollup output found for ${file}`)

  const { output, plugins, ...input } = config
  const filename = resolve('reports/bundle', `${name}.html`)
  const bundle = await rollup({
    ...input,
    plugins: [
      ...plugins.filter(plugin => plugin.name !== 'filesize'),
      visualizer({ filename, title: `watermark-js-plus · ${file}`, template: 'treemap', gzipSize: true }),
    ],
  })
  try {
    await bundle.generate(output.find(matches))
    console.log(filename)
  } finally {
    await bundle.close()
  }
}

process.env.NODE_ENV = 'production'
const { options, warnings } = await loadConfigFile(resolve('rollup.config.js'), {
  bundleConfigAsCjs: true,
  stdin: false,
})
warnings.flush()

const directory = await mkdtemp(join(tmpdir(), 'watermark-analyze-'))
try {
  const { visualizer } = await loadVisualizer(directory)
  await analyze(options, visualizer, 'dist/index.esm.js', 'standard')
  await analyze(options, visualizer, 'dist/ie/index.esm.js', 'ie')
} finally {
  await rm(directory, { recursive: true, force: true })
}
