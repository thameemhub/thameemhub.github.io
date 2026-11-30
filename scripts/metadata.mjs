import { readFile, writeFile } from "node:fs/promises";
const url = new URL(process.env.SITE_URL || "https://thameemhub.github.io");
if (url && !["http:", "https:"].includes(url.protocol))
  throw new Error("SITE_URL must be an HTTP(S) origin");
const base = url?.origin;
if (base) {
  const path = "dist/index.html";
  const html = (await readFile(path, "utf8"))
    .replace("</head>", '<link rel="canonical" href="' + base + '/"></head>')
    .replace(
      'content="/images/social-preview.jpg"',
      'content="' + base + '/images/social-preview.jpg"',
    );
  await writeFile(path, html);
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      base +
      "/</loc></url></urlset>",
  );
}
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (base ? "Sitemap: " + base + "/sitemap.xml\n" : ""),
);
