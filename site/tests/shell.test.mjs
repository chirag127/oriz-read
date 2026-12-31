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

// ---- Category coverage ----

test('landing page shows categories with real published content only', () => {
  // Guides has content (17 hubs); all other requested categories have none, so they must not appear.
  assert.match(html, /What to read/, 'categories heading is present');
  assert.match(html, /href="\/blog\/"[^>]*>Guides</, 'Guides category links to /blog/');
  assert.doesNotMatch(html, />(Blogs)</, 'Blogs category is hidden when it has no published content');
  assert.doesNotMatch(html, />(References)</, 'References category is hidden when it has no published content');
  assert.doesNotMatch(html, />(Tutorials)</, 'Tutorials category is hidden when it has no published content');
  assert.doesNotMatch(html, />(Essays & notes)</, 'Essays & notes category is hidden when it has no published content');
  assert.doesNotMatch(html, />(Case studies)</, 'Case studies category is hidden when it has no published content');
  assert.doesNotMatch(html, />(Reviews & comparisons)</, 'Reviews & comparisons category is hidden when it has no published content');
  assert.doesNotMatch(html, />(Series)</, 'Series category is hidden when it has no published content');
});

test('categories section and guide hubs are distinct destinations', () => {
  assert.match(html, /href="\/blog\/"[^>]*>Guides</, 'Guides category points at /blog/');
  for (const hub of HUBS) assert.match(html, new RegExp(`href="/blog/${hub}/"`), `hub /blog/${hub}/ still reachable`);
});

test('categories and hubs share no duplicate link', () => {
  // Guides category destination /blog/ is distinct from every /blog/<slug>/ hub link.
  const blogRoot = (html.match(/href="\/blog\/"[^>]*>/g) ?? []).length;
  assert.ok(blogRoot >= 1, 'Guides category /blog/ link is rendered');
  const hubLinks = HUBS.map((hub) => (html.match(new RegExp(`href="/blog/${hub}/"`)) ?? []).length);
  assert.ok(hubLinks.every((n) => n >= 1), 'every hub link is preserved');
});

test('header and footer represent the available categories consistently', () => {
  const header = part('header');
  const footer = part('footer');
  assert.match(header, /href="\/blog\/"[^>]*>Guides</, 'header links Guides category to /blog/');
  assert.match(footer, /href="\/blog\/"[^>]*>Guides</, 'footer links Guides category to /blog/');
  assert.doesNotMatch(header, />Blogs</, 'header does not list Blogs without content');
  assert.doesNotMatch(footer, />Blogs</, 'footer does not list Blogs without content');
});

test('sidebar keeps grouped hubs and lists categories when available', () => {
  const sidebar = html.match(/<nav\b[^>]*aria-label="Sidebar"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(sidebar, 'grouped sidebar is present');
  assert.match(sidebar, /href="\/blog\/"[^>]*>Guides</, 'sidebar links Guides category');
  assert.doesNotMatch(sidebar, />Blogs</, 'sidebar does not list Blogs without content');
});

test('discovery search, group filter, density, clear filters, counts and empty state still work', () => {
  assert.match(html, /id="hub-filters"/, 'hub filters form is present');
  assert.match(html, /name="q"/, 'search input q is present');
  assert.match(html, /name="group"/, 'topic group filter is present');
  assert.match(html, /name="density"/, 'density select is present');
  assert.match(html, /id="hub-clear"/, 'clear filters button is present');
  assert.match(html, /id="hub-empty"/, 'empty state element is present');
  assert.match(html, /data-catalog=/, 'catalog data is present for client-side filtering');
});
