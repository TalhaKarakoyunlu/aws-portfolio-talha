// Post-build step: renders every route to static HTML and writes sitemap.xml.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx` (server bundle).
import { access, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routes, siteUrl, contentProblems, projectImages } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

// Fail the build (and so the deploy) on content mistakes rather than shipping them.
const missingImages = [];
for (const src of projectImages) {
  try {
    await access(path.join(root, 'public', src));
  } catch {
    missingImages.push(src);
  }
}
const problems = [...contentProblems, ...missingImages.map((src) => `Image not found in public/: ${src}`)];
if (problems.length > 0) {
  console.error(`Content check failed:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--app-head--> or <!--app-html--> placeholder');
}

const fill = (url) => {
  const { html, head } = render(url);
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
};

const outputFor = (route) =>
  route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.slice(1), 'index.html');

for (const route of routes) {
  const file = outputFor(route);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, fill(route));
}

// Served by CloudFront for unknown paths (see infra/README.md).
await writeFile(path.join(distDir, '404.html'), fill('/404'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => `  <url><loc>${siteUrl}${route}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + 404.html, wrote sitemap.xml`);
