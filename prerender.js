/**
 * Bakes the React tree into dist/index.html after `vite build`.
 *
 * The site lives or dies on search traffic ("Hox", "Hox Infotech"), and the
 * FAQPage structured data is only valid if the answers are actually in the
 * HTML — so the deployed page ships fully rendered and React hydrates it,
 * rather than shipping an empty <div id="root"> for crawlers to guess at.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(projectRoot, 'dist', 'index.html');
const ssrEntryPath = path.join(projectRoot, 'dist-ssr', 'entry-server.js');
const ROOT_PLACEHOLDER = '<div id="root"></div>';

if (!fs.existsSync(htmlPath)) {
    throw new Error('dist/index.html is missing — run `vite build` before prerendering.');
}
if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js is missing — run the --ssr build before prerendering.');
}

const template = fs.readFileSync(htmlPath, 'utf8');
if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`Could not find ${ROOT_PLACEHOLDER} in dist/index.html — nothing to prerender into.`);
}

const { render } = await import(pathToFileURL(ssrEntryPath).href);

// React emits <link rel="preload"> tags for images it renders. They belong in
// <head>, not in the middle of the body where renderToString leaves them, and
// moving them keeps the markup hydration matches free of stray nodes.
const hoisted = [];
const appHtml = render().replace(/<link\b[^>]*\brel="preload"[^>]*>/g, (tag) => {
    hoisted.push(tag);
    return '';
});

const html = template
    .replace('</head>', `${hoisted.join('')}</head>`)
    .replace(ROOT_PLACEHOLDER, `<div id="root">${appHtml}</div>`);

fs.writeFileSync(htmlPath, html);
fs.rmSync(path.join(projectRoot, 'dist-ssr'), { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${(appHtml.length / 1024).toFixed(1)} kB of markup).`);
