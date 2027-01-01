import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build} from 'vite';
import {readRecipe} from './recipe.mjs';

const root = new URL('../', import.meta.url);
const path = relative => fileURLToPath(new URL(relative, root));
const recipe = JSON.stringify(readRecipe());
const [{output}] = await build({
  root: path('.'),
  configFile: false,
  publicDir: false,
  logLevel: 'warn',
  resolve: {
    dedupe: ['three'],
    alias: {'wne-scene': path('runtime/wne-browser.mjs')},
  },
  build: {
    write: false,
    target: 'es2022',
    sourcemap: false,
    lib: {entry: path('src/viewer.mjs'), formats: ['iife'], name: 'FerryBuilding'},
    rolldownOptions: {output: {codeSplitting: false}},
  },
});
const [bundle] = output;
if (output.length !== 1 || bundle.type !== 'chunk' || bundle.imports.length || bundle.dynamicImports.length) {
  throw new Error('Expected one self-contained browser bundle');
}

const [template, palm, license, notice] = await Promise.all([
  readFile(path('src/frame.html'), 'utf8'),
  readFile(path('src/palms/palm.wasm')),
  readFile(path('node_modules/three/LICENSE'), 'utf8'),
  readFile(path('runtime/NOTICE.md'), 'utf8'),
]);
const html = template
  .replace('/*BUNDLE*/', () => bundle.code.replace(/<\/script/gi, '<\\/script'))
  .replace('/*RECIPE*/', () => recipe.replace(/</g, '\\u003c'))
  .replace('/*WASM*/', () => palm.toString('base64'))
  .replace('/*NOTICES*/', () => license + '\n' + notice)
  .replace('<title>Fireworks &amp; Weather · Ferry Building</title>', '<title>Ferry Building · San Francisco in 100% Procedural 3D</title>');
await mkdir(path('dist/'), {recursive: true});
await Promise.all([
  writeFile(path('dist/index.html'), html),
  writeFile(path('dist/recipe.json'), recipe),
  writeFile(path('dist/.nojekyll'), ''),
]);
console.log(`Built dist/index.html (${Buffer.byteLength(html).toLocaleString('en-US')} bytes)`);
