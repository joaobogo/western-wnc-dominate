// "Done means" checks from the 14 Dec 2026 SEO fix list, run against dist/ and
// public/_redirects. Usage: node scripts/check-seo-fix-list-dec14.mjs (after npm run build)
import { readFileSync, existsSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { loadRedirectRules, resolveUrl } from "./lib/redirect-rules.mjs";

const dist = "dist";
const rules = loadRedirectRules();
const fileFor = (p) => [join(dist, p, "index.html"), join(dist, `${p}.html`), join(dist, p === "/" ? "index.html" : p)].find((f) => existsSync(f) && statSync(f).isFile());
const isLive = (p) => !!fileFor(p);
let fail = 0;
const bad = (m) => { fail++; console.log("FAIL", m); };

// 1. Every sitemap URL: 200, indexable, self-canonical.
const locs = [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/highlandernc\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
console.log("\n# Sitemap crawl (status, robots, canonical)");
for (const p of locs) {
  const f = fileFor(p);
  if (!f) { bad(`${p} 404`); continue; }
  const html = readFileSync(f, "utf8");
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "(none)";
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "(none)";
  const ok = !/noindex/.test(robots) && canon === `https://highlandernc.com${p === "/" ? "/" : p}`;
  console.log(`${ok ? "ok  " : "FAIL"} 200 ${p} | robots=${robots.split(",")[0]} | canonical=${canon.replace("https://highlandernc.com", "") || "/"}`);
  if (!ok) fail++;
  if (/\/service-areas\/[^/]+\/[^/]+$/.test(p) && p !== "/service-areas/hendersonville-nc/roof-repair" && !p.startsWith("/service-areas/county/")) bad(`city x service URL in sitemap: ${p}`);
}

// 2. Retired city x service URLs: one 301 to the right target.
console.log("\n# Retired pages");
const src = readFileSync("src/data/seo-consolidation.ts", "utf8");
const dec14 = src.slice(src.indexOf("SEO fix list, 14 Dec 2026"));
const retired = [...dec14.matchAll(/"(\/service-areas\/[^"]+)":\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]);
if (retired.length !== 16) bad(`expected 16 retired, found ${retired.length}`);
const extra = [["/finance", "/financing"], ["/hibu-video-splash", "/"], ["/roofing?_r=abc", "/roofing"], ["/?_r=1", "/"], ["/blog/mountain-construction-project-cashiers-nc", "/blog/construction-project-highlands-nc"]];
for (const [from, to] of [...retired, ...extra]) {
  for (const u of [`https://highlandernc.com${from}`, `https://highlandernc.com${from.replace(/(\?|$)/, "/$1")}`]) {
    if (u.includes("?") && u.includes("/?") && from !== "/?_r=1") continue;
    const r = resolveUrl(rules, u, { isLive });
    const hops = r.hops.filter((h) => !h.hostOnly);
    const ok = r.terminal === "live" && hops.length === 1 && hops[0].rule.status === 301 && r.final.path === to;
    console.log(`${ok ? "ok  " : "FAIL"} ${u.replace("https://highlandernc.com", "")} -> 301 (${hops.length} hop) -> ${r.final.path} [${r.terminal}]`);
    if (!ok) fail++;
  }
}
const held = resolveUrl(rules, "https://highlandernc.com/service-areas/hendersonville-nc/roof-repair", { isLive });
console.log(`${held.hops.length === 0 && held.terminal === "live" ? "ok  " : "FAIL"} /service-areas/hendersonville-nc/roof-repair stays 200 (held for John)`);

// 3. No page links to a city x service URL (other than the held one).
console.log("\n# Internal links to city x service URLs (all built pages)");
const htmlFiles = [];
const walk = (d) => { for (const n of readdirSync(d)) { const f = join(d, n); statSync(f).isDirectory() ? walk(f) : f.endsWith(".html") && htmlFiles.push(f); } };
walk(dist);
const linkers = new Map();
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/href="(?:https:\/\/highlandernc\.com)?(\/service-areas\/(?!county\/)[a-z0-9-]+\/[a-z0-9-]+)\/?(?:[?#][^"]*)?"/g)) {
    const k = m[1];
    if (!linkers.has(k)) linkers.set(k, new Set());
    linkers.get(k).add(f.replace(/^dist\//, "/").replace(/\/?index\.html$|\.html$/, "") || "/");
  }
}
for (const [href, pages] of linkers) {
  const okHeld = href === "/service-areas/hendersonville-nc/roof-repair";
  console.log(`${okHeld ? "note" : "FAIL"} ${href} linked from ${pages.size} page(s): ${[...pages].slice(0, 6).join(", ")}${pages.size > 6 ? " …" : ""}`);
  if (!okHeld) fail++;
}
if (!linkers.size) console.log("ok   none");

// 4. Footer: 4 towns + 2 showrooms + View All Service Areas, no Also Serving.
console.log("\n# Footer");
const home = readFileSync(fileFor("/"), "utf8");
const footer = home.slice(home.lastIndexOf("<footer"));
const pm = footer.slice(footer.indexOf("Primary Markets"), footer.indexOf("View All Service Areas") + 30);
const townLinks = [...pm.matchAll(/href="(\/service-areas\/[a-z-]+|\/locations\/[a-z-]+|\/service-areas)"/g)].map((m) => m[1]);
console.log("Primary Markets block links:", townLinks.join(", "));
if (footer.includes("Also Serving")) bad("footer still has Also Serving");
const expected = ["/service-areas/franklin-nc", "/service-areas/highlands-nc", "/service-areas/cashiers-nc", "/service-areas/sylva-nc", "/locations/franklin-nc", "/locations/sylva-nc", "/service-areas"];
if (JSON.stringify(townLinks) !== JSON.stringify(expected)) bad("footer links differ from 4 towns + 2 showrooms + View All");
else console.log("ok   4 towns + 2 showrooms + View All Service Areas");

// 5. /blog?q= and robots.txt; nothing outputs _r=; no ?town= links.
console.log("\n# Blog search, _r, ?town=");
const robots = readFileSync("dist/robots.txt", "utf8");
console.log(`${robots.includes("Disallow: /blog?q=") ? "ok  " : "FAIL"} robots.txt has Disallow: /blog?q=`);
let rOut = 0, townOut = 0;
for (const f of htmlFiles) { const h = readFileSync(f, "utf8"); if (/[?&]_r=/.test(h)) rOut++; if (/request-inspection\?town=/.test(h)) townOut++; }
const jsDir = join(dist, "assets"); for (const n of readdirSync(jsDir)) if (n.endsWith(".js")) { const j = readFileSync(join(jsDir, n), "utf8"); if (/"_r"|[?&]_r=/.test(j)) rOut++; if (/request-inspection\?town=/.test(j)) townOut++; }
console.log(`${rOut ? "FAIL" : "ok  "} files that output _r=: ${rOut}`);
console.log(`${townOut ? "FAIL" : "ok  "} files linking /request-inspection?town=: ${townOut}`);
fail += rOut + townOut + (robots.includes("Disallow: /blog?q=") ? 0 : 1);

// 6. /lp/* still built (200) and untouched by redirects.
console.log("\n# Landing pages");
const lp = existsSync(join(dist, "lp")) ? readdirSync(join(dist, "lp")) : [];
for (const n of lp) {
  const p = `/lp/${n.replace(/\.html$/, "").replace(/\/index$/, "")}`;
  const r = resolveUrl(rules, `https://highlandernc.com${p}`, { isLive });
  const ok = r.terminal === "live" && r.hops.length === 0;
  console.log(`${ok ? "ok  " : "FAIL"} ${p} 200`); if (!ok) fail++;
}
if (!lp.length) bad("no /lp pages in dist");

console.log(`\n${fail ? `${fail} FAILURES` : "ALL CHECKS PASSED"} — ${locs.length} sitemap URLs, ${htmlFiles.length} built pages scanned`);
process.exit(fail ? 1 : 0);
