import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pages } from "../src/site.js";
import { publicReviews } from "../src/data/reviews.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(resolve(dist, "assets"), { recursive: true });
await mkdir(resolve(dist, "assets/brand"), { recursive: true });

for (const page of pages) {
  const target = resolve(dist, page.output);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page.html, "utf8");
}

await cp(resolve(root, "src/styles.css"), resolve(dist, "assets/styles.css"));
await cp(resolve(root, "src/responsive-fix.css"), resolve(dist, "assets/responsive-fix.css"));
await cp(resolve(root, "src/brand-integration.css"), resolve(dist, "assets/brand-integration.css"));
await cp(resolve(root, "src/contact.css"), resolve(dist, "assets/contact.css"));
await cp(resolve(root, "src/density.css"), resolve(dist, "assets/density.css"));
await cp(resolve(root, "src/project-artwork.css"), resolve(dist, "assets/project-artwork.css"));
await cp(resolve(root, "src/script.js"), resolve(dist, "assets/site.js"));
await cp(resolve(root, "src/assets/hero.png"), resolve(dist, "assets/hero.png"));
for (const filename of ["word-search-adventure-menu.jpg", "word-search-adventure-gameplay.jpg", "word-search-adventure-adventure-map.jpg", "trivia-generator-setup.jpg", "trivia-generator-text-game.jpg", "trivia-generator-image-game.jpg"]) {
  await cp(resolve(root, "src/assets", filename), resolve(dist, "assets", filename));
}
for (const filename of ["arrow-adventure-logo.webp", "maze-adventure-logo.svg", "hero-960.webp", "hero-1672.webp", "why-is-there-a-hole-in-the-middle-of-town-480.webp", "why-is-there-a-hole-in-the-middle-of-town-960.webp"]) {
  await cp(resolve(root, "src/assets", filename), resolve(dist, "assets", filename));
}
await cp(resolve(root, "src/assets/why-is-there-a-hole-in-the-middle-of-town.png"), resolve(dist, "assets/why-is-there-a-hole-in-the-middle-of-town.png"));
await cp(resolve(root, "src/assets/brand/mirpworks-logo-source.jpg"), resolve(dist, "assets/brand/mirpworks-logo-source.jpg"));
await cp(resolve(root, "src/assets/brand/mirpworks-logo.jpg"), resolve(dist, "assets/brand/mirpworks-logo.jpg"));
await cp(resolve(root, "src/assets/brand/mirpworks-mark.jpg"), resolve(dist, "assets/brand/mirpworks-mark.jpg"));
for (const review of publicReviews) {
  for (const photograph of review.originalPhotographs ?? []) {
    const prefix = `/assets/reviews/${review.slug}/`;
    if (!photograph.src.startsWith(prefix) || photograph.src.includes("..")) {
      throw new Error(`Review photograph for ${review.slug} must be stored under ${prefix}`);
    }
    const assetPath = photograph.src.slice(1);
    const source = resolve(root, "src", assetPath);
    const target = resolve(dist, assetPath);
    await mkdir(dirname(target), { recursive: true });
    await cp(source, target);
  }
}
await cp(resolve(root, "src/favicon.svg"), resolve(dist, "favicon.svg"));
await writeFile(resolve(dist, "_headers"), "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n", "utf8");
await writeFile(resolve(dist, "404.html"), pages[0].html.replace("<title>Mirpworks</title>", "<title>Page not found — Mirpworks</title>").replace("<main id=\"main\">", "<main id=\"main\"><section class=\"page-head shell\"><p class=\"eyebrow\">404</p><h1>Page not found.</h1><p><a class=\"text-link\" href=\"/\">Return to Mirpworks →</a></p></section><div hidden>" ).replace("</main>", "</div></main>"), "utf8");

console.log(`Built ${pages.length} routes in dist/`);
