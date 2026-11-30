#!/usr/bin/env node
/**
 * Build-time prerendering.
 *
 * Every route in public/prerender-manifest.json (written in prebuild by
 * scripts/generate-prerender-manifest.ts: the sitemap URLs plus the noindex
 * coverage pages, county hubs and funnel steps) is rendered in headless
 * Chromium against the built `dist/` output and written back as a real HTML
 * file (`dist/<route>.html`, so the host serves `/<route>` directly with no
 * trailing-slash redirect; "/" → dist/index.html). Crawlers that do not execute JavaScript
 * (OAI-SearchBot, PerplexityBot, ClaudeBot, social scrapers) therefore see
 * the route's own <title>, description, canonical, JSON-LD and <h1>.
 *
 * React still boots on top of the snapshot (src/main.tsx hydrates when
 * #root already has children), so the SPA behaves exactly as before.
 *
 * Run: node scripts/prerender.mjs   (wired as npm "postbuild")
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { createServer } from "node:http";
import { chromium } from "playwright";

const DIST = resolve("dist");
const PORT = Number(process.env.PRERENDER_PORT || 4173);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const BASE_URL = "https://highlandernc.com";
const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY || 6);
const PAGE_TIMEOUT_MS = 20_000;
const SOFT_BUDGET_MS = 10 * 60 * 1000;

/** App-only paths that must never be prerendered (noindex / form funnels / admin). */
const EXCLUDED_PREFIXES = [
  "/admin",
  "/.lovable",
  "/front-desk",
  "/intake",
  "/consultation",
  "/quote-flow",
  "/seo-monitoring",
];

// The noindex funnel routes that used to be listed here (NOINDEX_ROUTES) now
// live in scripts/generate-prerender-manifest.ts, so there is one list of
// "routes that must exist as HTML" and it ships as public/prerender-manifest.json.

const isExcluded = (p) =>
  EXCLUDED_PREFIXES.some((x) => p === x || p.startsWith(`${x}/`));

/** Third-party origins blocked during prerender: faster, and no tracking markup. */
const BLOCKED_HOSTS = [
  "googletagmanager.com",
  "google-analytics.com",
  "connect.facebook.net",
  "analytics.tiktok.com",
  "snap.licdn.com",
  "maps.googleapis.com",
  "app.realworklabs.com",
  "veluxsolutions.com",
  "supabase.co",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
];

// ---------------------------------------------------------------- routes
function routesFromManifest() {
  const file = resolve("public/prerender-manifest.json");
  if (!existsSync(file)) {
    console.error(
      "prerender: public/prerender-manifest.json missing — run `bun scripts/generate-prerender-manifest.ts` (prebuild does this after generate-sitemap).",
    );
    process.exit(1);
  }
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  const paths = (manifest.routes || []).map((p) => p.replace(/\/+$/, "") || "/");
  return [...new Set(paths)].filter((p) => !isExcluded(p));
}

// ---------------------------------------------------------- static server
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

// The pristine SPA shell, read once before anything is written. "/" is prerendered
// first and overwrites dist/index.html, so reading the file per request would hand
// every later route the homepage snapshot (and its prerendered-at stamp) as its shell.
let SHELL_HTML = null;

function startServer() {
  SHELL_HTML ??= readFileSync(join(DIST, "index.html"));
  const server = createServer((req, res) => {
    const url = new URL(req.url, ORIGIN);
    const filePath = join(DIST, decodeURIComponent(url.pathname));
    const ext = url.pathname.slice(url.pathname.lastIndexOf("."));
    if (MIME[ext] && existsSync(filePath)) {
      res.writeHead(200, { "content-type": MIME[ext] });
      res.end(readFileSync(filePath));
      return;
    }
    // SPA fallback — every route serves the shell, React renders it.
    res.writeHead(200, { "content-type": MIME[".html"] });
    res.end(SHELL_HTML);
  });
  return new Promise((ok) => server.listen(PORT, "127.0.0.1", () => ok(server)));
}

// ------------------------------------------------------------ post-process
function postProcess(html, route) {
  // No trailing slash — the one URL shape used by internal links, the sitemap,
  // og:url and the file the host serves, so a crawler never follows a redirect
  // from the canonical. The homepage is always "/".
  const canonical =
    route === "/__404"
      ? null
      : route === "/"
        ? `${BASE_URL}/`
        : `${BASE_URL}${route.toLowerCase().replace(/\/+$/, "")}`;

  // Exactly one canonical, self-referencing.
  const canonicalTag = canonical
    ? `<link rel="canonical" href="${canonical}">`
    : "";
  let seenCanonical = false;
  html = html.replace(/<link[^>]+rel="canonical"[^>]*>/gi, () => {
    if (seenCanonical || !canonicalTag) return "";
    seenCanonical = true;
    return canonicalTag;
  });
  if (canonicalTag && !seenCanonical) {
    html = html.replace(/<\/head>/i, `  ${canonicalTag}\n</head>`);
  }

  // Keep only the first injected SEOHead JSON-LD node (static Organization +
  // WebSite scripts in index.html carry no data-seo-ld and are untouched).
  let seenLd = false;
  html = html.replace(
    /<script[^>]*data-seo-ld[^>]*>[\s\S]*?<\/script>/gi,
    (m) => {
      if (seenLd) return "";
      seenLd = true;
      return m;
    },
  );

  // The inline loaders in index.html (GTM, RealWork Labs) insert their
  // <script src> tags at runtime; those inserted tags were being frozen into
  // the snapshot, so every visitor's browser loaded each vendor twice — once
  // from the static tag, once from the inline snippet. Strip any script whose
  // host is a blocked third party; the snippet re-adds it on the real page.
  html = html.replace(
    /<script\b[^>]*\bsrc="https?:\/\/([^/"]+)[^"]*"[^>]*>\s*<\/script>\s*/gi,
    (m, host) => (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`)) ? "" : m),
  );

  // Keep only the shell's own <link rel="modulepreload"> tags. Vite's
  // dynamic-import helper and the idle route warmer (lib/route-preload) add
  // more at runtime, and the snapshot froze ~30 of them into every page head
  // (Thank You, Financing, Intake…), so each visitor fetched them at high
  // priority, competing with the CSS the first paint needs. The page's own
  // code-split chunks are still loaded before hydration (lib/lazy-preload).
  const shellPreloads = new Set(
    [...String(SHELL_HTML ?? "").matchAll(/<link\b[^>]*rel="modulepreload"[^>]*href="([^"]+)"/gi)].map((m) => m[1]),
  );
  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/gi, (tag) => {
    const href = (tag.match(/href="([^"]+)"/i) || [])[1];
    return href && shellPreloads.has(href) ? tag : "";
  });

  // Scroll-reveal animations (framer-motion `initial={{ opacity: 0, y: 16 }}`)
  // were frozen into the snapshot for anything that had not scrolled into the
  // prerender viewport, so a real visitor saw blank space until JavaScript ran
  // and the reveal fired (site audit 2026-09-07, M2). Emit the settled state:
  // visible and un-shifted. After hydration framer-motion re-applies its own
  // initial state to off-screen elements and animates them in on scroll.
  html = html.replace(
    /style="([^"]*)"/g,
    (m, style) => {
      if (!/opacity:\s*0(?![.\d])/.test(style) || !/translate[XY]\(/.test(style)) return m;
      const settled = style
        .replace(/opacity:\s*0(?![.\d])/, "opacity: 1")
        .replace(/transform:\s*[^;"]*translate[XY]\([^;"]*/, "transform: none");
      return `style="${settled}"`;
    },
  );

  if (!/<html[^>]*\slang=/i.test(html)) {
    html = html.replace(/<html/i, '<html lang="en"');
  }

  // Exactly one freshness stamp per page: drop any inherited from the shell first.
  html = html.replace(/<meta name="prerendered-at"[^>]*>\s*/gi, "");
  html = html.replace(
    /<\/head>/i,
    `  <meta name="prerendered-at" content="${new Date().toISOString()}">\n</head>`,
  );

  return `<!doctype html>\n${html}`;
}

// Primary prerender artifact: dist/<route>.html. Netlify serves these through
// its pretty-URL handling. Lovable's static host does not reliably map an
// extensionless deep link such as /lp/roofing to /lp/roofing.html, so paid
// landing pages also get a physical directory index at
// dist/lp/roofing/index.html. Emitting both keeps Netlify behavior unchanged
// while making direct Lovable ad clicks and refreshes work.
function outPathFor(route) {
  if (route === "/") return join(DIST, "index.html");
  if (route === "/__404") return join(DIST, "404.html");
  return join(DIST, `${route.replace(/^\//, "").replace(/\/+$/, "")}.html`);
}

function staticHostIndexPathFor(route) {
  if (!route.startsWith("/lp/")) return null;
  return join(DIST, route.replace(/^\//, "").replace(/\/+$/, ""), "index.html");
}

// ------------------------------------------------------------------- run
const TITLE_NOT_APPLIED = "SKIPPED (title not applied)";
/** How long a lazy-loaded section may keep its placeholder before the route is failed. */
const LAZY_TIMEOUT_MS = 20_000;

/**
 * The static <title> and <meta name="description"> of the SPA shell
 * (dist/index.html), read at runtime. A non-home route is only ready once
 * SEOHead has replaced BOTH with the route's own values — comparing against a
 * hard-coded constant silently broke the moment index.html's title changed,
 * and pages were snapshotted with the homepage head.
 */
function readStaticHead() {
  const shell = readFileSync(join(DIST, "index.html"), "utf8");
  const title = (shell.match(/<title>([^<]*)<\/title>/i) || [, ""])[1].trim();
  const description = (shell.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [, ""])[1].trim();
  if (!title) throw new Error("dist/index.html has no static <title> to compare against.");
  return { title, description };
}

async function renderRoute(context, route, staticHead) {
  const started = Date.now();
  const page = await context.newPage();
  const isHome = route === "/";
  let status = "ok";
  try {
    await page.goto(`${ORIGIN}${route === "/__404" ? "/__404" : route}`, {
      waitUntil: "domcontentloaded",
      timeout: PAGE_TIMEOUT_MS,
    });

    // Readiness. Non-home routes: title AND description differ from the static
    // shell, SEOHead's JSON-LD node is attached, and an <h1> exists inside
    // #root. The homepage legitimately keeps the shell's title/description, so
    // it waits for the <h1> and the JSON-LD node only.
    // The 404 page is the one route that emits no JSON-LD node by design.
    const needsLd = route !== "/__404";
    const ready = await page
      .waitForFunction(
        ([staticTitle, staticDescription, home, wantLd]) => {
          const root = document.getElementById("root");
          const hasH1 = !!root && !!root.querySelector("h1");
          const hasLd = !wantLd || !!document.querySelector("script[data-seo-ld]");
          if (home) return hasH1 && hasLd;
          const desc = document.querySelector('meta[name="description"]');
          const titleReady = document.title.trim() !== staticTitle;
          const descReady = !!desc && (desc.getAttribute("content") || "").trim() !== staticDescription;
          return hasH1 && titleReady && descReady && hasLd;
        },
        [staticHead.title, staticHead.description, isHome, needsLd],
        { timeout: PAGE_TIMEOUT_MS },
      )
      .then(() => true)
      .catch(() => false);

    if (!ready) {
      // Timed out. Pages without a JSON-LD node (the 404 page) still get a
      // snapshot as long as their own head landed; the post-check below
      // decides whether the title was applied.
      const hasH1 = await page.evaluate(() => !!document.querySelector("#root h1"));
      if (!hasH1) throw new Error(`no <h1> inside #root after ${PAGE_TIMEOUT_MS / 1000}s`);
    }
    await page.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => {});

    // Lazy below-the-fold sections (Suspense fallbacks marked
    // data-prerender-pending, see Index.tsx) carry SEO content — FAQ questions,
    // town and footer links. The snapshot must not be taken while any
    // placeholder is still on the page (P3.7 caught the homepage FAQPage being
    // emitted with none of its questions rendered).
    const lazyReady = await page
      .waitForFunction(() => !document.querySelector("[data-prerender-pending]"), null, {
        timeout: LAZY_TIMEOUT_MS,
      })
      .then(() => true)
      .catch(() => false);
    if (!lazyReady) {
      throw new Error(`lazy sections still pending after ${LAZY_TIMEOUT_MS / 1000}s`);
    }

    // Make the snapshot hydratable (React #418/#423 on every page before):
    //  - React keeps adjacent text nodes ("4.8" + "/5 on Google") separate and
    //    renderToString marks each boundary with an empty comment. A browser
    //    snapshot has no markers, so the parser merges them and hydration
    //    fails. Insert the same <!-- --> separators React expects.
    //  - Widgets that only appear after mount (cookie notice, sticky bars) are
    //    tagged data-client-only and dropped, so the snapshot matches React's
    //    first client render; they mount again on the client as usual.
    await page.evaluate(() => {
      const root = document.getElementById("root");
      if (!root) return;
      root.querySelectorAll("[data-client-only]").forEach((el) => el.remove());
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const texts = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) texts.push(n);
      for (const t of texts) {
        if (t.nextSibling && t.nextSibling.nodeType === Node.TEXT_NODE) {
          t.parentNode.insertBefore(document.createComment(" "), t.nextSibling);
        }
      }
    });
    // Entrance animations caught before they finished. The snapshot is taken as
    // soon as the page is ready, so a framer-motion element that fades in on
    // mount (after a delay) or on scroll (not yet in view) was written out at
    // its starting state: `opacity: 0`. A visitor then saw blank space where
    // the content is until JavaScript ran: the whole /about hero, and the hero
    // labels on the homepage, /roofing and /construction (Nov 2026 speed audit:
    // /about's largest paint waited 2 s on it). The rule below (opacity 0 +
    // translate) only covered slide-up reveals.
    //
    // Read each hidden element's own motion props from React and write the
    // state the animation ends in. Only a real entrance is touched: it starts
    // at opacity 0 and its `animate` / `whileInView` target is visible.
    // Anything hidden by state (closed accordion, inactive tab, toggled icon)
    // has a hidden target and is left alone. Settling and reading the HTML
    // happen in one call, so no animation frame can undo it in between.
    const html = await page.evaluate(() => {
      const root = document.getElementById("root");
      const fiberOf = (el) => {
        const key = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
        return key ? el[key] : null;
      };
      // The motion component is the closest non-DOM ancestor of the element.
      const motionProps = (el) => {
        let fiber = fiberOf(el)?.return;
        for (let i = 0; fiber && i < 8 && typeof fiber.type !== "string"; i += 1, fiber = fiber.return) {
          const props = fiber.memoizedProps;
          if (props && typeof props === "object" && ("initial" in props || "animate" in props || "whileInView" in props)) return props;
        }
        return null;
      };
      const asState = (value, variants) => {
        const v = typeof value === "string" ? variants?.[value] : value;
        return v && typeof v === "object" && !Array.isArray(v) ? v : null;
      };
      const last = (v) => (Array.isArray(v) ? v[v.length - 1] : v);
      const identity = { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0 };
      const isIdentity = (key, v) => v === undefined || parseFloat(v) === identity[key];
      for (const el of root ? root.querySelectorAll("[style*='opacity']") : []) {
        const shown = parseFloat(el.style.opacity);
        if (!(shown < 1)) continue;
        const props = motionProps(el);
        if (!props) continue;
        const from = asState(props.initial, props.variants);
        const to = asState(props.animate, props.variants) ?? asState(props.whileInView, props.variants);
        if (!from || !to || last(from.opacity) !== 0) continue;
        const target = last(to.opacity);
        if (typeof target !== "number" || target <= shown) continue;
        el.style.opacity = String(target);
        if (el.style.transform && Object.keys(identity).every((k) => isIdentity(k, last(to[k])))) {
          el.style.transform = "none";
        }
        // Other animated CSS properties (letter-spacing, filter…) with a plain end value.
        for (const [key, value] of Object.entries(to)) {
          const end = last(value);
          if (key in identity || key === "opacity" || key === "transition" || key === "transitionEnd") continue;
          if (typeof end === "string" && key in el.style && el.style[key]) el.style[key] = end;
        }
      }
      // Count-up numbers (AnimatedCounter) caught mid-count: write the real value.
      for (const el of root ? root.querySelectorAll("[data-final]") : []) {
        const final = el.getAttribute("data-final");
        if (final !== null && el.textContent !== final) el.textContent = final;
      }
      return document.documentElement.outerHTML;
    });

    // Post-check: a non-home snapshot that still carries the shell's title was
    // captured before SEOHead ran. Never ship it — mark and let main() fail.
    const snapTitle = (html.match(/<title>([^<]*)<\/title>/i) || [, ""])[1].trim();
    if (!isHome && snapTitle === staticHead.title) {
      status = TITLE_NOT_APPLIED;
    } else {
      if (!ready) status = "ok (no JSON-LD node)";
      const processed = postProcess(html, route);
      const out = outPathFor(route);
      mkdirSync(resolve(out, ".."), { recursive: true });
      writeFileSync(out, processed);

      const staticIndex = staticHostIndexPathFor(route);
      if (staticIndex) {
        mkdirSync(resolve(staticIndex, ".."), { recursive: true });
        writeFileSync(staticIndex, processed);
      }
    }
  } catch (err) {
    status = `SKIPPED (${err.message.split("\n")[0]})`;
  } finally {
    await page.close();
  }
  return { route, ms: Date.now() - started, status };
}

async function runPool(context, routes, results, staticHead) {
  let i = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (i < routes.length) {
      const route = routes[i++];
      const r = await renderRoute(context, route, staticHead);
      results.push(r);
      if (r.status !== "ok") console.warn(`  ⚠ ${r.route} — ${r.status}`);
    }
  });
  await Promise.all(workers);
}

async function main() {
  if (!existsSync(join(DIST, "index.html"))) {
    console.error("prerender: dist/index.html missing — run vite build first.");
    process.exit(1);
  }

  let all = routesFromManifest();
  // PRERENDER_LIMIT=n renders only the first n routes — for local smoke tests.
  const limit = Number(process.env.PRERENDER_LIMIT || 0);
  if (limit > 0) all = all.slice(0, limit);
  const routes = [...all, "/__404"];
  const blogRoutes = routes.filter((r) => r.startsWith("/blog/"));
  const coreRoutes = routes.filter((r) => !r.startsWith("/blog/"));

  const staticHead = readStaticHead();
  console.log(
    `prerender: ${routes.length} routes (${coreRoutes.length} core, ${blogRoutes.length} blog) @ ${CONCURRENCY} pages`,
  );
  console.log(`  static shell title: "${staticHead.title}" — non-home routes must replace it before snapshot`);

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch(
      // Escape hatch for environments that ship their own Chromium build.
      process.env.PRERENDER_CHROMIUM ? { executablePath: process.env.PRERENDER_CHROMIUM } : {},
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const missingBrowser = /Executable doesn't exist|browser executable/i.test(message);
    if (missingBrowser && process.env.NETLIFY !== "true") {
      console.warn("prerender: Chromium is unavailable in this non-Netlify build environment; keeping the Vite build and skipping static snapshots.");
      server.close();
      return;
    }
    server.close();
    throw error;
  }
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    userAgent:
      "Mozilla/5.0 (compatible; HighlanderPrerender/1.0; +https://highlandernc.com)",
  });
  // Lets components skip work that only a real visitor's browser does on mount
  // (src/lib/prerender.ts), so the snapshot matches the first client render.
  await context.addInitScript(() => { window.__HL_PRERENDER__ = true; });
  await context.route("**/*", (r) => {
    const host = new URL(r.request().url()).hostname;
    if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) {
      return r.abort();
    }
    return r.continue();
  });

  const t0 = Date.now();
  const results = [];
  await runPool(context, coreRoutes, results, staticHead);

  // Budget guard: if core alone ate the budget, widen the pool for blog posts
  // so the whole build still fits inside Netlify's limit.
  if (Date.now() - t0 > SOFT_BUDGET_MS / 2) {
    const extra = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await extra.addInitScript(() => { window.__HL_PRERENDER__ = true; });
    await extra.route("**/*", (r) => {
      const host = new URL(r.request().url()).hostname;
      if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return r.abort();
      return r.continue();
    });
    console.log("prerender: core pass slow — running blog posts in a second pool");
    await Promise.all([
      runPool(context, blogRoutes.filter((_, i) => i % 2 === 0), results, staticHead),
      runPool(extra, blogRoutes.filter((_, i) => i % 2 === 1), results, staticHead),
    ]);
    await extra.close();
  } else {
    await runPool(context, blogRoutes, results, staticHead);
  }

  await browser.close();
  server.close();

  const total = Date.now() - t0;
  const ok = results.filter((r) => r.status.startsWith("ok"));
  const skipped = results.filter((r) => !r.status.startsWith("ok"));
  const titleNotApplied = results.filter((r) => r.status === TITLE_NOT_APPLIED);
  const slow = [...results].sort((a, b) => b.ms - a.ms).slice(0, 10);
  console.log(`\nprerender: ${ok.length}/${results.length} pages in ${(total / 1000).toFixed(1)}s`);
  console.log(
    `  avg ${(results.reduce((s, r) => s + r.ms, 0) / results.length / 1000).toFixed(2)}s/page`,
  );
  console.log("  slowest:");
  for (const r of slow) console.log(`    ${(r.ms / 1000).toFixed(2)}s  ${r.route}`);
  if (total > SOFT_BUDGET_MS) {
    console.warn(`  ⚠ prerender exceeded the ${SOFT_BUDGET_MS / 60000}-minute budget.`);
  }
  if (skipped.length) {
    console.warn(`  ⚠ ${skipped.length} route(s) skipped:`);
    for (const r of skipped) console.warn(`    ${r.route} — ${r.status}`);
  }
  if (titleNotApplied.length) {
    console.error(
      `\nprerender: ${titleNotApplied.length} route(s) were snapshotted with the static shell title — SEOHead never applied. Build failed.`,
    );
    process.exit(1);
  }
  // A skipped route is a missing page on Netlify (no SPA fallback, P1.2/P1.4),
  // so any skip fails the build — the same rule seo:check enforces (P6.1 #11).
  if (skipped.length) {
    console.error(`\nprerender: ${skipped.length} route(s) skipped — every manifest route must be written. Build failed.`);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error("prerender failed:", e);
  process.exit(1);
});
