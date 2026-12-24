import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { seoPages, seoSchema } from "../src/seo.js";

const origin = "https://www.harshcreates.in";
const dist = new URL("../dist/", import.meta.url);
const distPath = fileURLToPath(dist);
const template = await readFile(new URL("index.html", dist), "utf8");
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const schemaText = value => JSON.stringify(value).replaceAll("<", "\\u003c");

for (const page of seoPages) {
  const url = origin + page.path;
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(page.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${origin + page.image}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escape(page.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escape(page.description)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${origin + page.image}$2`)
    .replace(/<script type="application\/ld\+json" data-seo-schema><\/script>/,
      `<script type="application/ld+json" data-seo-schema>${schemaText(seoSchema(page, origin))}</script>`);
  if (page.path !== "/") {
    const folder = join(distPath, page.path.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, "index.html"), html);
  } else {
    await writeFile(new URL("index.html", dist), html);
  }
}

const xmlEscape = value => value.replaceAll("&", "&amp;");
await writeFile(new URL("sitemap.xml", dist),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  seoPages.map(page => `  <url><loc>${xmlEscape(origin + page.path)}</loc></url>`).join("\n") +
  "\n</urlset>\n");
await writeFile(new URL("robots.txt", dist), `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`);
