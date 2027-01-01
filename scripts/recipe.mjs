import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);

export function readRecipe() {
  const manifest = JSON.parse(readFileSync(new URL('world.json', root), 'utf8'));
  assert.equal(manifest.entry, 'forms.pipe');
  const text = readFileSync(new URL('forms.pipe', root), 'utf8');
  assert.equal(createHash('sha256').update(text).digest('hex'), manifest.hashes[manifest.entry]);
  assert.ok(!manifest.packedMeshes && !manifest.textureSets);
  for (const surface of Object.values(manifest.surfaces)) {
    assert.ok(['plain', 'water'].includes(surface.kind) && !surface.layer && !surface.textureSet && !surface.bump);
  }
  return {...manifest, sources: {[manifest.entry]: text}};
}
