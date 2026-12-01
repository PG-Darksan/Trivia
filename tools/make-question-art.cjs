#!/usr/bin/env node
// Writes the per-question illustrations to dist/art/q/<name>.svg from Google's Noto Emoji
// (Apache License 2.0), for every name used in materials/question-images.json, and removes
// SVGs that are no longer used. Run from the repository root:
//
//   npm install --no-save @iconify-json/noto @iconify/utils
//   node tools/make-question-art.cjs && node prepare.cjs
//
// Names are Noto Emoji names as listed by @iconify-json/noto (e.g. "chipmunk", "mouse").
// Never assign images people find unpleasant (cockroach, spider, snake, worm, microbe, rat,
// organs, blood, skull, …) and never one that shows the answer — see README.
const fs = require('node:fs');
const path = require('node:path');
const { getIconData, iconToSVG, iconToHTML, replaceIDs } = require('@iconify/utils');
const noto = require('@iconify-json/noto/icons.json');

const outDir = path.join('dist', 'art', 'q');
const map = JSON.parse(fs.readFileSync(path.join('materials', 'question-images.json'), 'utf8'));
const names = [...new Set(Object.values(map).filter(Boolean))].sort();
fs.mkdirSync(outDir, { recursive: true });

let failed = 0;
for (const name of names) {
  const data = getIconData(noto, name);
  if (!data) {
    console.error(`unknown Noto Emoji name: ${name}`);
    failed++;
    continue;
  }
  const svg = iconToSVG(data, { height: 'auto' });
  // Stable, file-specific ids so gradients never clash
  const body = replaceIDs(svg.body, 'n-' + name.replace(/[^a-z0-9]+/gi, '-') + '-');
  fs.writeFileSync(path.join(outDir, name + '.svg'), iconToHTML(body, svg.attributes) + '\n');
}
const keep = new Set(names.map((n) => n + '.svg'));
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith('.svg') && !keep.has(file)) fs.unlinkSync(path.join(outDir, file));
}
console.log(`dist/art/q: ${names.length} illustrations for ${Object.values(map).filter(Boolean).length} questions`);
if (failed) process.exit(1);
