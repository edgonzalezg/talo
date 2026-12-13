// Visits public design pages and saves a screenshot and an outline of each one.
// Usage: pnpm crawl <start url> [--match=/c/,/docs/] [--max=20]
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const AGENT = "design-reference-crawler";
const DELAY_MS = 1200;

/** Reads the start address and the limits from the command line. */
function readArguments([start, ...flags]) {
  if (!start) throw new Error("Give the address to start from.");
  const options = Object.fromEntries(
    flags.map((flag) => flag.replace(/^--/, "").split("=")),
  );
  return {
    start: new URL(start),
    match: options.match?.split(",") ?? [],
    max: Math.min(Number(options.max ?? 20), 100),
  };
}

/** Returns the rules of robots.txt that apply to every crawler or to this one. */
async function readRobots(origin) {
  const response = await fetch(new URL("/robots.txt", origin), {
    headers: { "user-agent": AGENT },
  });
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`robots.txt answered ${response.status}.`);

  const rules = [];
  let applies = false;
  let readingAgents = false;
  for (const line of (await response.text()).split(/\r?\n/)) {
    const [, field, value] = /^\s*([\w-]+)\s*:\s*([^#]*)/.exec(line) ?? [];
    if (!field) continue;
    const name = field.toLowerCase();
    if (name === "user-agent") {
      const matches = value.trim() === "*" || value.trim().toLowerCase() === AGENT;
      applies = readingAgents ? applies || matches : matches;
      readingAgents = true;
      continue;
    }
    readingAgents = false;
    const path = value.trim();
    if (applies && path && (name === "allow" || name === "disallow")) {
      rules.push({ allow: name === "allow", path });
    }
  }
  return rules;
}

/** Tells if a rule covers a path; `*` is anything and `$` is the end. */
function covers(rule, path) {
  const pattern = rule.path
    .replace(/[.+?^{}()|[\]\\]/g, "\\$&")
    .replaceAll("*", ".*");
  return new RegExp(`^${pattern}`).test(path);
}

/** Applies the longest rule, as the robots.txt standard asks. */
function isAllowed(rules, { pathname, search }) {
  const [rule] = rules
    .filter((candidate) => covers(candidate, pathname + search))
    .sort((a, b) => b.path.length - a.path.length || b.allow - a.allow);
  return rule?.allow ?? true;
}

/** Collects what a page shows: titles, controls and links of the same site. */
function readPage() {
  const texts = (selector, limit) =>
    [...document.querySelectorAll(selector)]
      .map((element) =>
        (element.getAttribute("aria-label") ?? element.textContent ?? "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80),
      )
      .filter((text, index, all) => text && all.indexOf(text) === index)
      .slice(0, limit);
  return {
    title: document.title,
    headings: texts("h1, h2, h3", 60),
    controls: texts("button, [role=tab], [role=switch], input, select", 60),
    links: [...document.querySelectorAll("a[href]")].map(({ href }) => href),
  };
}

const { start, match, max } = readArguments(process.argv.slice(2));
const rules = await readRobots(start.origin);
const folder = join(import.meta.dirname, "../..", ".references", start.hostname);
await mkdir(folder, { recursive: true });

const queue = [start.href];
const seen = new Set(queue);
const outline = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

while (queue.length > 0 && outline.length < max) {
  const url = new URL(queue.shift());
  if (!isAllowed(rules, url)) {
    console.log(`skip ${url.pathname} (robots.txt)`);
    continue;
  }
  const response = await page.goto(url.href, { waitUntil: "load" });
  const status = response?.status() ?? 0;
  // The site asked to stop, so the crawl ends instead of trying another way.
  if ([401, 403, 429].includes(status)) {
    console.log(`stop: ${url.pathname} answered ${status}`);
    break;
  }
  if (status >= 400) continue;

  await page.waitForTimeout(DELAY_MS);
  const { links, ...content } = await page.evaluate(readPage);
  const name = url.pathname.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home";
  await page.screenshot({ path: join(folder, `${name}.png`) });
  outline.push({ path: url.pathname, ...content });
  console.log(`${status} ${url.pathname}`);

  for (const link of links) {
    const next = new URL(link);
    next.hash = "";
    next.search = "";
    const wanted =
      next.origin === start.origin &&
      (match.length === 0 || match.some((part) => next.pathname.includes(part)));
    if (!wanted || seen.has(next.href)) continue;
    seen.add(next.href);
    queue.push(next.href);
  }
}

await browser.close();
await writeFile(join(folder, "outline.json"), JSON.stringify(outline, null, 2));
console.log(`${outline.length} pages in ${folder}`);
