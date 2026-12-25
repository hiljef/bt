import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const astroRequire = createRequire(import.meta.resolve('astro'));
const { optimize } = await import(pathToFileURL(astroRequire.resolve('svgo')).href);

test('SVG optimization applies and removes stylesheet selectors', () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
    <style>g > .keep:first-child{fill:red}.unused{fill:blue}</style>
    <g><path class="keep" d="M0 0h10v10z"/><circle cx="15" cy="15" r="3"/></g>
  </svg>`;
  const result = optimize(svg).data;

  assert.match(result, /<path[^>]+(?:fill="red"|fill:red)/);
  assert.match(result, /<circle/);
  assert.doesNotMatch(result, /unused|fill:blue/);
});
