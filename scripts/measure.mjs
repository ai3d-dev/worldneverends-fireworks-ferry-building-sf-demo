import {gzipSync} from 'node:zlib';
import {materializeForms} from '../runtime/wne-browser.mjs';
import {readRecipe} from './recipe.mjs';

const recipe = readRecipe();
const recipeText = JSON.stringify(recipe);
const {parts} = await materializeForms({
  source: recipe.sources[recipe.entry], programs: recipe.programs, seed: recipe.seed,
});
const shapes = new Map(parts.map(part => [part.name, part]));
const bufferBytes = {};
let triangles = 0;
for (const [shape] of recipe.objects) {
  const part = shapes.get(shape);
  if (!part) throw new Error(`Missing shape ${shape}`);
  triangles += part.index.length / 3;
  for (const [name, values] of Object.entries(part)) {
    if (ArrayBuffer.isView(values)) bufferBytes[name] = (bufferBytes[name] ?? 0) + values.byteLength;
  }
}
const recipeBytes = Buffer.byteLength(recipeText);
const expandedMeshBytes = Object.values(bufferBytes).reduce((total, bytes) => total + bytes, 0);
console.log(JSON.stringify({
  recipeBytes,
  recipeGzipBytes: gzipSync(recipeText, {level: 9}).byteLength,
  expandedMeshBytes,
  smallerPercent: 100 * (1 - recipeBytes / expandedMeshBytes),
  placements: recipe.objects.length,
  triangles,
  bufferBytes,
}, null, 2));
