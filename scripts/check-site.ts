// Checks the built site: forbidden words, address, placeholders, scripts, languages, links and size
// (RF-SITE-03, 06, 11, 36, 38, 39, 41, 42, 44). Run after `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const ORIGIN = 'https://castrosfix.pt';
/** Page, style, font and drawings of any page, without photos. */
const MAX_PAGE_KB = 150;
/** The whole home page on a phone, with every photo. */
const MAX_HOME_KB = 500;
/** Width in pixels that a phone asks for: the photo at the top, and the ones in two columns. */
const PHONE_WIDTH = { first: 1080, other: 560 };

const FORBIDDEN: [string, RegExp][] = [
  ['tax word', /(?<!\p{L})(faturas?|IVA|NIF|invoices?|VAT)(?!\p{L})/iu],
  ['brand not in lowercase', /(?:Castro|CASTRO)(?:’|'|&#39;|&rsquo;)[sS]/],
  ['postal code', /\b\d{4}-\d{3}\b/],
  ['street address', /(?<!\p{L})(rua|avenida|travessa|praceta)\s+\p{Lu}/u],
  ['placeholder', /Localidade [A-Z]\b|example\.(com|pt)|910000001|\{area\}|undefined/],
  ['inline style', /<style\b|\sstyle=/i],
  ['file of another site', /<(img|link rel="(stylesheet|icon|preload)")[^>]*(src|srcset|href)="https?:/i],
];

/** The only pages with a script, and the only ones where the headers allow it (RF-SITE-36). */
const SCRIPT_PAGES = ['contactos.html', 'en/contact.html'];

const problems: string[] = [];
const kb = (bytes: number) => Math.ceil(bytes / 1024);
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[1] ?? '');
const weigh = (url: string) => {
  const content = readFileSync(join(DIST, url));
  return ['.html', '.css', '.js', '.svg'].includes(extname(url)) ? gzipSync(content).length : content.length;
};

/** "/sobre" → "sobre.html", "/en" → "en/index.html". Undefined when the page does not exist. */
function fileOf(url: string): string | undefined {
  const name = url.slice(1);
  return [name, `${name}.html`, name ? `${name}/index.html` : 'index.html'].find(
    (path) => existsSync(join(DIST, path)) && statSync(join(DIST, path)).isFile(),
  );
}

const pages = readdirSync(DIST, { recursive: true, encoding: 'utf8' })
  .filter((name) => name.endsWith('.html'))
  .map((name) => name.split(sep).join('/'));
const html = new Map(pages.map((name) => [name, readFileSync(join(DIST, name), 'utf8')]));
const seen = new Map<string, string>();
let largest = 0;

for (const [name, text] of html) {
  const fail = (problem: string) => problems.push(`${name}: ${problem}`);
  for (const [label, pattern] of FORBIDDEN) if (pattern.test(text)) fail(label);

  const scripts = text.match(/<script\b[^>]*>/gi) ?? [];
  const files = all(text, /<script type="module" src="(\/_astro\/[^"]+\.js)"><\/script>/g);
  if (scripts.length !== files.length) fail('inline script or script of another site');
  if (files.length !== (SCRIPT_PAGES.includes(name) ? 1 : 0)) fail(`${files.length} scripts`);
  for (const file of files) {
    const code = readFileSync(join(DIST, file), 'utf8');
    if (/127\.0\.0\.1|localhost|demo-castros/.test(code)) fail('built for the emulator');
    if (!code.includes('castros-labs-public')) fail('the script does not name the public project');
  }

  const lang = name.startsWith('en/') ? 'en' : 'pt-PT';
  if (!text.includes(`<html lang="${lang}"`)) fail(`language is not ${lang}`);
  if ((text.match(/<h1\b/g) ?? []).length !== 1) fail('needs exactly one h1');
  if (/<img(?![^>]*\salt)[^>]*>/.test(text)) fail('image without alt');

  if (name !== '404.html') {
    const title = all(text, /<title>([^<]+)/g)[0];
    const description = all(text, /<meta name="description" content="([^"]+)"/g)[0];
    for (const value of [title, description]) {
      if (!value) fail('no title or description');
      else if (seen.has(value)) fail(`same title or description as ${seen.get(value)}`);
      else seen.set(value, name);
    }
    // Each page points to itself and to its translation, and the translation points back.
    const canonical = all(text, /rel="canonical" href="([^"]+)"/g)[0] ?? '';
    const versions = all(text, /rel="alternate" hreflang="(?:pt-PT|en)" href="([^"]+)"/g);
    if (versions.length !== 2 || !versions.includes(canonical)) fail('language links are wrong');
    for (const version of versions) {
      const other = fileOf(version.replace(ORIGIN, '') || '/');
      if (!other || !html.get(other)?.includes(`href="${canonical}"`)) fail(`no way back from ${version}`);
    }
  }

  for (const link of all(text, /<a [^>]*href="(\/[^"]*)"/g)) {
    const [path = '', anchor] = link.split('#');
    const target = fileOf(path);
    if (!target) fail(`broken link ${link}`);
    else if (anchor && !html.get(target)?.includes(`id="${anchor}"`)) fail(`broken anchor ${link}`);
  }

  // Size without photos: the page, its styles, the fonts they use and the drawings.
  const css = all(text, /<link rel="stylesheet" href="([^"]+)"/g);
  const fonts = css.flatMap((path) => all(readFileSync(join(DIST, path), 'utf8'), /url\(([^)]+woff2)\)/g));
  const drawings = all(text, /(?:src|href)="(\/[^"]+\.svg)"/g);
  let bytes = 0;
  for (const file of new Set([`/${name}`, ...css, ...fonts, ...drawings, ...files])) bytes += weigh(file);
  largest = Math.max(largest, bytes);
  if (kb(bytes) > MAX_PAGE_KB) fail(`${kb(bytes)} KB without photos, over ${MAX_PAGE_KB} KB`);

  if (name === 'index.html' || name === 'en/index.html') {
    const photos = new Set<string>();
    for (const tag of text.match(/<img[^>]*srcset="[^"]*"[^>]*>/g) ?? []) {
      const wanted = tag.includes('loading="eager"') ? PHONE_WIDTH.first : PHONE_WIDTH.other;
      const sizes = all(tag, /srcset="([^"]*)"/g)[0]!
        .split(', ')
        .map((entry) => entry.split(' '))
        .map(([url = '', width = '0w']) => ({ url, width: parseInt(width, 10) }))
        .sort((a, b) => a.width - b.width);
      photos.add((sizes.find((size) => size.width >= wanted) ?? sizes.at(-1)!).url);
    }
    for (const photo of photos) bytes += weigh(photo);
    if (kb(bytes) > MAX_HOME_KB) fail(`${kb(bytes)} KB with photos, over ${MAX_HOME_KB} KB`);
    else console.log(`${name}: ${kb(bytes)} KB on a phone, with ${photos.size} photos (limit ${MAX_HOME_KB} KB)`);
  }
}

if (pages.length !== 13) problems.push(`${pages.length} pages, expected 13`);

// firebase.json: scripts and Firestore only in the pages of SCRIPT_PAGES.
const { hosting } = JSON.parse(readFileSync('firebase.json', 'utf8')) as {
  hosting: { headers: { source: string; headers: { key: string; value: string }[] }[] };
};
const allowed = SCRIPT_PAGES.map((name) => `/${name.replace('.html', '')}`);
for (const { source, headers } of hosting.headers) {
  const csp = headers.find(({ key }) => key === 'Content-Security-Policy')?.value;
  if (csp && /script-src|connect-src/.test(csp) !== allowed.includes(source)) {
    problems.push(`firebase.json: wrong Content-Security-Policy for ${source}`);
  }
}
for (const page of allowed) {
  if (!hosting.headers.some(({ source }) => source === page)) problems.push(`firebase.json: no rule for ${page}`);
}
for (const problem of problems) console.error(`FAIL ${problem}`);
if (problems.length > 0) process.exit(1);
console.log(`OK: ${pages.length} pages, up to ${kb(largest)} KB without photos (limit ${MAX_PAGE_KB} KB)`);
