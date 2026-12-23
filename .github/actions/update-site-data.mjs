// Refresh only the values displayed on the site. Keep the last good stats on failure.
import { readFile, writeFile } from 'node:fs/promises';
import { makeTheme } from './theme.mjs';

const dataPath = new URL('../../data.js', import.meta.url);
const source = await readFile(dataPath, 'utf8');
const site = JSON.parse(source.replace(/^const SITE_DATA = /, '').replace(/;\s*$/, ''));
const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

if (!process.argv.includes('--theme-only')) {
  const previous = JSON.stringify(site.sharing);
  for (const item of site.sharing) {
    if (!item.repo) continue;
    try {
      const response = await fetch(`https://api.github.com/repos/${item.repo}`, {
        headers, signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const repo = await response.json();
      item.language = repo.language || item.language || 'Markdown';
      item.stars = repo.stargazers_count ?? item.stars;
      item.forks = repo.forks_count ?? item.forks;
    } catch (error) {
      console.warn(`Kept previous stats for ${item.repo}: ${error.message}`);
    }
  }
  if (JSON.stringify(site.sharing) !== previous) site.updatedAt = new Date().toISOString().slice(0, 10);
}

site.theme = makeTheme();
await writeFile(dataPath, `const SITE_DATA = ${JSON.stringify(site, null, 2)};\n`);
