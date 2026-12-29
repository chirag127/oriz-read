// Build-output check for the kit shell (run after `pnpm build`): `pnpm test`.
// It reads out/index.html and the built CSS, so it checks what visitors get.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const out = join(import.meta.dirname, '..', 'out');
const html = readFileSync(join(out, 'index.html'), 'utf8');
const part = (tag) => html.match(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`))?.[0] ?? '';
const HUBS = [
  'banking', 'invest', 'tax', 'careers', 'business', 'gov', 'health', 'family', 'home', 'food', 'style',
  'livestock', 'learn', 'tech', 'ai', 'travel', 'leisure',
];

test('header uses plain kit nav buttons, no pills and nothing sticky', () => {
  const header = part('header');
  assert.ok(header, 'page has a <header>');
  assert.doesNotMatch(header, /rounded-full/);
  assert.match(header, /rounded-\[0\.5rem\]/);
  assert.doesNotMatch(html, /\bsticky\b/);
});

test('current page is marked in header and sidebar under the /read/ prefix', () => {
  const current = html.match(/<a href="\/read\/" aria-current="page"[^>]*>/g) ?? [];
  assert.ok(current.length >= 2, `header and sidebar mark /read/ as current, got ${current.length}`);
  assert.match(part('header'), /bg-muted/);
});

test('phone menu home label does not repeat the Home hub label', () => {
  const labels = [...part('header').matchAll(/>([^<>]+)<\/a>/g)].map((m) => m[1].trim());
  const homes = labels.filter((l) => l === 'Home');
  assert.ok(homes.length <= 1, `"Home" appears ${homes.length} times in the header`);
});

test('page uses the kit sidebar with grouped hub links', () => {
  const sidebar = html.match(/<nav\b[^>]*aria-label="Sidebar"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(sidebar, 'grouped sidebar is present');
  assert.match(sidebar, /data-oriz-sidebar-heading/);
  for (const hub of HUBS) assert.match(sidebar, new RegExp(`href="/blog/${hub}/"`), `sidebar links /blog/${hub}/`);
});

test('link grid uses kit CardGrid and LinkCard with descriptions', () => {
  const cards = html.match(/class="group\/card /g) ?? [];
  assert.ok(cards.length >= HUBS.length, `at least ${HUBS.length} kit cards, got ${cards.length}`);
  const descriptions = html.match(/data-oriz-card-description/g) ?? [];
  assert.equal(descriptions.length, cards.length, 'every card has a one-line description');
});

test('kit footer says MIT, links Cookies', () => {
  const footer = part('footer');
  assert.match(footer, /href="\/"[^>]*>Oriz home<\/a>/);
  assert.match(footer, /© \d{4} Oriz by Chirag Singhal\. Open source under/);
  assert.match(footer, /href="https:\/\/github\.com\/chirag127\/oriz-read"[^>]*>MIT<\/a>/);
  assert.match(footer, /href="\/legal\/cookies\/"[^>]*>Cookies</);
});

test('page frame and assets: kit frame grid, assets under /read/_astro/', () => {
  assert.match(html, /data-oriz-frame-grid/);
  assert.match(html, /href="\/read\/_astro\/[^"]+\.css"/);
});

test('built CSS holds the kit shell classes (shell.css import)', () => {
  const dir = join(out, 'read', '_astro');
  const css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
  assert.match(css, /\.rounded-\\\[0\\\.5rem\\\]/);
  assert.match(css, /\.w-56\b/);
  assert.match(css, /group\\\/card/);
});
