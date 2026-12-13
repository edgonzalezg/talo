// Captures the overview of a running Talo and composes the social image around it.
// Usage: node src/scripts/build-og-image.mjs [address]
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const address = process.argv[2] ?? "http://localhost:3000";
const root = join(import.meta.dirname, "../..");
const output = join(root, "src/app/opengraph-image.png");

const brand = await readFile(join(root, "src/shell/brand/index.tsx"), "utf8");
const [roof, wing] = [...brand.matchAll(/\sd="([^"]+)"/g)].map(([, path]) => path);

const browser = await chromium.launch();

/** Photographs the real page, sharp enough to enlarge. */
async function captureOverview() {
  const page = await browser.newPage({
    viewport: { width: 1290, height: 900 },
    deviceScaleFactor: 3,
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  // The collapsed sidebar leaves room for the charts.
  await page.addInitScript(() => {
    const state = { scheme: "light", sidebar: "collapsed", looks: {} };
    localStorage.setItem("talo.preferences", JSON.stringify({ state, version: 1 }));
  });
  await page.goto(new URL("/talo", address).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.getByText("Recurring revenue by week").waitFor();
  const image = await page.screenshot();
  await page.close();
  return image.toString("base64");
}

const overview = await captureOverview();
const page = await browser.newPage({
  viewport: { width: 1280, height: 640 },
  deviceScaleFactor: 2,
});
await page.setContent(
  `<!doctype html>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;600&display=block">
<style>
  * { margin: 0; box-sizing: border-box }
  body { width: 1280px; height: 640px; overflow: hidden; position: relative; background: #444ce7; color: #fff; font-family: "Hanken Grotesk" }
  .copy { position: absolute; left: 72px; top: 64px; bottom: 64px; width: 432px; display: flex; flex-direction: column }
  .brand { display: flex; align-items: center; gap: 14px; font-size: 40px; font-weight: 600; letter-spacing: -.02em }
  .brand svg { width: 56px; height: 56px; margin-left: -7px }
  h1 { margin-top: auto; font-size: 60px; line-height: 1.04; font-weight: 600; letter-spacing: -.03em; text-wrap: balance }
  p { margin-top: 24px; font-size: 25px; line-height: 1.35; font-weight: 500; color: #e0e4ff }
  .address { margin-top: auto; font-size: 25px; font-weight: 600; color: #fff }
  img { position: absolute; left: 552px; top: 64px; width: 1006px; border-radius: 18px; box-shadow: 0 24px 64px rgb(17 20 92 / .38) }
</style>
<div class="copy">
  <div class="brand"><svg viewBox="0 0 24 24" fill="#fff"><path d="${roof}"/><path d="${wing}" opacity=".55"/></svg>Talo</div>
  <h1>Open source SaaS dashboard</h1>
  <p>Next.js 16, React 19, Tailwind&nbsp;4.<br>Free to use and modify.</p>
  <div class="address">talo.edggdev.cloud</div>
</div>
<img src="data:image/png;base64,${overview}">`,
  { waitUntil: "networkidle" },
);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: output });
await browser.close();

console.log(`${output} ${Math.round((await stat(output)).size / 1024)} KB`);
