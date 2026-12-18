// Site Fix Spec QA (docs/site-fix-2026-12/SPEC.md §6). Node 18+.
// Crawls sitemap.xml and checks the rules in the spec.
//   node scripts/seo-qa.mjs https://highlandernc.com
//   node scripts/seo-qa.mjs http://localhost:4173   (local dist; header checks need Netlify)
//
// Differences from the spec text, both decided 17 Dec 2026 (TRACKER.md):
//   - tpo/epdm are not banned: John confirmed Highlander installs low-slope membranes (B5).
//   - a noindex sent as an X-Robots-Tag header counts as noindex (HL-06 uses the header
//     for /front-desk, which is served the SPA shell and has no page of its own).
const base = (process.argv[2] || 'https://highlandernc.com').replace(/\/$/, '');
const banned = /\b(copper|real cedar|natural cedar|gaf|owens corning|presidential|grand manor|5-inch gutters?|angi|homeadvisor)\b/i;
const mustNoindex = ['/front-desk','/construction-builder','/roofing-builder','/roofing-intake','/construction-intake','/design-intake','/consultation','/thank-you','/lp/roof-replacement','/lp/roofing','/lp/construction'];
const get = async (p, opts = {}) => fetch(base + p, { redirect: 'manual', ...opts });
const sm = await (await get('/sitemap.xml')).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const problems = [];
for (const u of urls) {
  const r = await get(u);
  if (r.status !== 200) { problems.push([u, 'status ' + r.status]); continue; }
  const h = await r.text();
  const title = (h.match(/<title>([^<]*)<\/title>/i) || [, ''])[1];
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/i) || [, ''])[1];
  const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ''));
  if (h1s.length !== 1) problems.push([u, 'h1 count ' + h1s.length]);
  h1s.forEach(t => { const half = t.slice(0, t.length / 2); if (t.length > 20 && t === half + half) problems.push([u, 'h1-doubled']); });
  if (title.length > 65) problems.push([u, 'title > 65']);
  if (/noindex/.test(robots)) problems.push([u, 'noindex in sitemap']);
  if (!/href="tel:/.test(h)) problems.push([u, 'no tel link']);
  const text = h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  if (!u.startsWith('/blog/') && banned.test(text)) {
    const m = text.match(new RegExp('.{0,60}' + banned.source + '.{0,60}', 'i'));
    problems.push([u, 'banned term: ' + text.match(banned)[0] + ' | ' + (m ? m[0].replace(/\s+/g, ' ').trim() : '')]);
  }
}
for (const u of mustNoindex) {
  const r = await get(u); if (r.status !== 200) continue;
  const h = await r.text();
  const header = r.headers.get('x-robots-tag') || '';
  if (!/<meta name="robots" content="[^"]*noindex/i.test(h) && !/noindex/i.test(header)) problems.push([u, 'should be noindex']);
  if (sm.includes(base + u + '<') || sm.includes('highlandernc.com' + u + '<')) problems.push([u, 'noindex page in sitemap']);
}
for (const u of ['/lp/roof-replacement', '/lp/roofing', '/lp/construction']) {
  const r = await get(u); if (r.status !== 200) problems.push([u, 'AD URL CHANGED: ' + r.status]);
}
console.table(problems);
process.exit(problems.length ? 1 : 0);
