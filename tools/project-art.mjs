// Validate the actual site renderer and optionally produce a local contact sheet.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
async function load(path, binding) {
  const source = await readFile(new URL(path, root), 'utf8');
  return runInNewContext(source + '\n' + binding, {}, { filename: path });
}

const art = await load('assets/project-art.js', 'ProjectArt');
const site = await load('data.js', 'SITE_DATA');
const names = new Set(art.names);
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const palette = Object.entries(site.theme.tones.paper).map(([key, color]) => `--${key}:${color}`).join(';');
const key = 'https://example.org/project';
const fallback = art.render(undefined, key);
assert.equal(fallback, art.render('unknown', key));
assert.notEqual(fallback, art.render(undefined, key + '/other'));

for (const item of site.sharing) {
  if (item.illustration) assert(names.has(item.illustration), `Unknown illustration for ${item.repo || item.title}: ${item.illustration}`);
}
const cards = [...names].map(name => {
  const svg = art.render(name, key);
  assert.equal(svg, art.render(name, key), name);
  assert.match(svg, /^<svg viewBox="0 0 400 220" aria-hidden="true"/, name);
  assert.doesNotMatch(svg, /NaN|Infinity|undefined|<image|<script|href=/, name);
  assert(svg.includes('var(--accent)'), `Missing accent: ${name}`);
  const labels = site.sharing.filter(i => i.illustration === name).map(i => i.title || i.repo.split('/').at(-1));
  return `<figure class="card"><div class="cover">${svg}</div>
    <figcaption><b>${escape(name)}</b> · ${escape(labels.join(', ') || 'unused')}</figcaption></figure>`;
});
const assigned = site.sharing.filter(i => i.illustration).length;
console.log(`${cards.length} illustrations, ${assigned} assigned projects, ${site.sharing.length - assigned} automatic covers.`);
if (process.argv[2] === '--preview') {
  const path = process.argv[3];
  assert(path?.endsWith('.html'), 'Provide an HTML output path for --preview');
  // Embed the same styles and fonts so the preview works from a local file.
  let css = await readFile(new URL('assets/style.css', root), 'utf8');
  for (const [ref, font] of css.matchAll(/url\("([^)"]+\.woff2)"\)/g)) {
    const bytes = await readFile(new URL('assets/' + font, root));
    css = css.replace(ref, `url("data:font/woff2;base64,${bytes.toString('base64')}")`);
  }
  const html = `<!doctype html><html lang="en" style="${palette}"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Project illustrations</title>
  <style>${css}</style>
  <style>main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr));gap:12px;padding:12px}
  figure{margin:0}figcaption{padding:8px 12px;font-size:14px;overflow-wrap:anywhere}</style>
  <main>${cards.join('\n')}</main></html>`;
  await writeFile(path, html, 'utf8');
  console.log(path);
}
