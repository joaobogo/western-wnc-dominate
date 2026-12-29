# Release log

One entry per release. Record the rollback point **before** each release (B2.5).

---

## 29 December Unslop polish pass — released by John's approval (29 Dec, 11:54 BRT)

- Rollback point: commit `213f724617ee3722247ce4c64bfc7536351bbcf7`, live deploy `6b2ae4dca033f48ff7afc687`.
- PR #88: https://github.com/joaobogo/western-wnc-dominate/pull/88 (Lovable draft moved to GitHub; live H1 kept).
- Pages: site-wide presentation (public routes only), homepage hero, callback timing. Forms, JobTread mapper, tracking, /front-desk, /admin, supabase and netlify.toml untouched.
- Verification: 1,049 tests and full production build (260 routes) pass; no placeholders in dist; Netlify deploy preview checked at 1440px.
- Open: RealWork "See work near you" tab edge to be checked on the live site.

## December 22 approved warranty article — prepared, unreleased

- Owner-approved URL: `/blog/roofing-warranties-explained`; one article, no duplicate URL.
- Base and rollback commit: `2654718e73df8d7e2c49f22d4ebdaf63a223af25`; live deploy `6b299dad0719a9f9026e427f`.
- Cover: generated illustrative mountain home, 1440 × 960 WebP, 192,754 bytes; not a real Highlander job photo.
- All 24 supplied non-anchor destinations preserved, including the Auben Realty link in its original rental-management paragraph. All eight Highlander destinations return 200 without redirect hops. Uploaded TOC anchors resolve; page-generated TOC replaces the upload's duplicate TOC.
- External verification: Auben Realty and three manufacturer destinations return 403; Google Maps and OpenStreetMap return 429. Original addresses remain intact, pending manual verification.
- Removed unsupported Highlander certification claims and cedar/copper offer wording. Other manufacturers' warranty examples are labelled comparisons, not promises of Highlander coverage. No new Highlander warranty length is asserted.
- Verification: 50 focused tests, changed-file lint and type checking pass; article, cover, clickable destinations and no horizontal overflow checked at 390, 768, 1280 and 1920 pixels. Development-only shared motion ref warnings were observed; shared components remain outside this article scope.
- PR #84: https://github.com/joaobogo/western-wnc-dominate/pull/84. All 1,035 tests, type checking, full production build (260 snapshots / 259 manifest routes) and strict SEO 15/15 PASS. Release is through this pull request, not Lovable publication. Live URL and live sitemap verification wait for merge and Netlify deployment.

## Front-desk call outcomes — prepared 18 Dec 2026 (unreleased)

- Separate branch: `claude/front-desk-outcomes-dec18`; main application files are untouched.
- Live rollback point checked during preparation: commit `3324b8e87a289d0a08f91cde1eab664e5dd2ed6c`, Netlify deploy `6b255244c9db401b36c64487`.
- Data correction is already applied: four owner-named test intake rows deleted; exactly 12 real booked calls backfilled with `outcome_at = created_at`; zero qualifying rows still missing an outcome.
- The three specified JobTread job IDs were absent in direct and organization-scoped reads. A known real job confirmed the lookup works. No blind CRM delete and no synthetic lead was sent.
- App changes: auto-booked outcome at save, matching selected outcome in the save banner, personal Needs a result list after one business day (Eastern, weekends skipped), and paginated history including older unresolved calls.
- Verification: focused unit tests and changed-source lint pass; type checking and production Vite bundle pass; desktop/phone browser QA uses only a temporary test user and mocked data/writes.
- Merge, release checks and Netlify deployment are separate steps; nothing was published from Lovable.

## Site Fix Spec (17 Dec 2026) — released 18 Dec 2026

**PR:** joaobogo/western-wnc-dominate#80, merged as `8ddae328` (merge commit), approved by John in chat 18 Dec.
**Live deploy:** `6b24b04279721d81a0f34f71` (build-info.json: commit `8ddae32`, built 2026-12-18T04:02:48Z).
**Rollback point:** the production deploy of `152919f8` (PR #79, the commit before this merge). In Netlify → Deploys, open the deploy for `152919f8` and choose "Publish deploy". Its deployId wasn't captured before release because the container couldn't reach the site then; read it from the Netlify deploy list.
**After merge:** Lovable regenerated `supabase/functions/mcp/index.ts` from the new business description (`32a47efa`), and updated its project memory.

### Gates
| Gate | Result |
|---|---|
| tests | 992/992 (incl. Lovable's HL-10 tests) |
| build + prerender | pass |
| seo:check | 15/15 PASS |
| copy-lint, check-tracking | pass |
| GitHub: Lint, test, build and route audit; Release QA; GitGuardian | pass |
| lint | 337 errors repo-wide, all pre-existing |
| perf:check | fails on both sides; see below |

### Production QA (18 Dec, after deploy)
- `/lp/roofing`, `/lp/roof-replacement`, `/lp/construction`, `/request-inspection`, Transylvania hub: 200. HL-16 301s land on the right pages. `/front-desk`: `X-Robots-Tag: noindex, nofollow`. Sitemap 209 URLs, Transylvania included.
- `scripts/seo-qa.mjs https://highlandernc.com`: only the reviewed comparison lines and job records (tracker §G).
- Mobile 375×667: Call in the first screen on every money and town page.
- Performance: an interleaved Lighthouse A/B of `152919f8` vs `8ddae328` built and served on the same machine (5 runs each) shows no change: Franklin TBT 602 vs 600 ms, roof repair 411 vs 437 ms, LCP equal. Production numbers from the container swing ±150 ms TBT between runs, so judge trends from PageSpeed Insights or CrUX, not single runs.

## Phase 0 baseline — Nov 17, 2026 (no code changes)

**Commit tested:** `953d4d3` (`main` HEAD, Lovable, "Add four uploaded blog articles…").
**Live deployId:** not recorded. `highlandernc.com` isn't reachable from the Claude Code cloud container. John: copy `deployId` and `shortCommit` from https://highlandernc.com/build-info.json here.

### Branches
- `git ls-remote` shows **no `edit/**` branches**. The only branches are `main`, `lovable-backup-main-1788375929` and `claude/*`.
- Every recent commit on `main` is by `gpt-engineer-app[bot]`, so **Lovable commits directly to `main`**. `sync-edit-branch-to-main` finds no edit branch and does nothing.
- `netlify.toml` comments still say to set the Netlify production branch to `edit/edt-2b43a08a…`. Check that Netlify → Branches → Production branch is `main`. If it is set to an old edit branch, production stops updating.
- Pull requests get Netlify deploy previews (`deploy-preview-<n>--highlandernc.netlify.app`; confirmed on PR #32). Whether plain branch pushes also deploy is set in the Netlify UI. It isn't visible from the repo.

### Environment
- `.env.local` is git-ignored (`*.local` in `.gitignore`). `.env` is tracked (Lovable commits it), so secrets must never go there.

### Gates (install: `npm install --legacy-peer-deps`)
| Gate | Result | Notes |
|---|---|---|
| `npm run lint` | ❌ exit 1 | **332 errors, 95 warnings, all pre-existing.** The rule for future phases: no *new* errors in changed files. |
| `npm test` | ✅ | 565/565 pass |
| `npm run build` | ✅ | 344/344 pages prerendered, 343 OG cards, llms-full 25/25. Outside Netlify, set `PRERENDER_CHROMIUM=/opt/pw-browsers/chromium`; otherwise prerender silently skips and every SEO check fails. |
| `npm run seo:check` | ❌ 1 rule | 11 of 12 rules pass, plus the regression suite. **Rule 10 copy-lint** fails on one sentence in `src/data/blogs-november5.ts` (`/blog/metal-shingles-vs-standing-seam`): "about 16 in. wide" (the abbreviation "in." reads as a sentence ending). It came from Lovable's blog upload and is pre-existing. Fix: write "16 inches wide". |
| `npm run perf:check` | ❌ | Lighthouse (simulated mobile throttling on a shared container): `/` n/a, franklin-nc 54, highlands-nc 48, roof-replacement 59, mountain-roofing-guide 59. CLS passes everywhere (≤ 0.011). TBT is 360–650 ms, mostly `react-vendor`. Unthrottled LCP was 165–206 ms. Treat these numbers as a **relative** baseline for this machine only. Compare future runs on the same machine. |

### Notes for later phases
- `.lovable/memory/index.md` "Voice" line says "24h response". That conflicts with B3 (no response-time promises). Flag it before reusing that memory.

## Decision — Nov 17, 2026
John confirmed the release path: work on `claude/*` → PR into `main` → merge only after "approved, release", with Lovable idle during the merge. There are no `edit/**` branches.
John (Nov 17): keep both branch changes: the shared honeypot on every form, and gutter leads routed to the Gutters division.

## Release 1 — Nov 17, 2026 (PR #34): Phase 2 + Phase 3
- **Approved by:** John ("publish").
- **Rollback point:** `main` at `420e253` before the merge. The production deployId could not be read from this container; Netlify → Deploys keeps the previous deploy. To roll back: GitHub Actions → Emergency rollback (`revert_head`), or republish that deploy in Netlify.
- **Pages changed:**
  - all six `/lp/*` pages and `?landing=` (site menu); v2 layout on `/lp/construction` only;
  - new `/services`;
  - site header everywhere (Services dropdown; desktop menu from 1280px; Blog and Contact moved to the menu panel and footer);
  - `/roofing/gutters` lead routing;
  - honeypot on every form;
  - phone_click de-duplication.
- **Local gates before release:**

  | Gate | Result |
  |---|---|
  | Tests | 587/587 |
  | Build | 345/345 prerendered |
  | `seo:check` | PASS |
  | `smoke:lp` | 10/10 |
  | Images | 0 broken |
  | Lighthouse | unchanged from baseline |

  Preview: https://deploy-preview-34--highlandernc.netlify.app
- **For Andrew:** see `docs/gtm-setup-needed.md` (phone_click halves on LPs: de-duplication, not lost calls).

## Release 2 — Nov 17, 2026 (PR #35)
- **Approved by:** John ("approved").
- **Rollback point:** `main` at `f1d6987` (Release 1). Netlify → Deploys keeps that deploy; or GitHub Actions → Emergency rollback.
- **Pages changed:**
  - a lead form on every service page (10 had none);
  - all six `/lp/*` pages on the upgraded layout with the site footer and breadcrumbs;
  - new `/construction/handyman`;
  - Blog back in the header; `/blogs` → `/blog`;
  - AI and stock images replaced with real Highlander photos on about 20 pages;
  - sticky mobile bar "Call now" → "Call Direct";
  - handyman leads → Small Projects, design leads → Design.
- **Local gates before release:**

  | Gate | Result |
  |---|---|
  | Tests | 609/609 |
  | Build | 346/346 prerendered |
  | `seo:check` | PASS |
  | `smoke:lp` | 10/10 |
  | Images | 0 broken |
  | Blog link | visible in the header at 1280–2560 px and in the phone menu |

  Preview: https://deploy-preview-35--highlandernc.netlify.app

## Hotfix — Nov 17, 2026 (PR #36)
- **Reported by:** John ("the handyman page is broken").
- **Cause:** the office-status chip changed its text after mount without the `data-client-only` tag. The prerender snapshot kept the live text, so React hit #425/#418/#423 and re-rendered the whole page on load. Affected the six `/lp/*` pages (since Release 1) and `/construction/handyman` (Release 2).
- **Fix:**
  - the chip now renders an empty, height-reserving slot first and adds the live chip client-only;
  - the old `/?landing=` links (a pre-existing mismatch: homepage snapshot, landing page render) now render fresh and no longer hydrate the wrong HTML;
  - `smoke:lp` now fails on any page error and also covers `/services` and `/construction/handyman`.
- **Rollback point:** `main` at `23083b9` (Release 2).
- **Gates:** tests 610/610 · build 346/346 · `seo:check` PASS · `smoke:lp` 12/12 (it failed 11/12 on the Release 2 build) · no hydration errors on 11 sampled site pages.

## Release 3 — Nov 17, 2026 (PR #37)
- **Approved by:** John ("approved").
- **Rollback point:** `main` at `b462a12` (hotfix, confirmed live by the site health check at 17:37 UTC).
- **Pages changed:**
  - reviews, real photos and related articles added to every service page and landing page that lacked them (shared ProofKit);
  - 3-field form on the Services hub and Service Areas;
  - Service Areas rebuilt (hero, "Find your town", order of sections);
  - four generated images in use, listed in `docs/asset-list.md` (Service Areas hero, Renovations hero + `/lp/construction` renovation card, Siding hero, Gutters hero). None is described as a Highlander job.
- **Local gates before release:**

  | Gate | Result |
  |---|---|
  | Tests | 613/613 |
  | Build | 346/346 prerendered |
  | `seo:check` | PASS |
  | `smoke:lp` | 12/12, no page errors |
  | Hydration errors on 6 changed pages | none |
  | Images | 0 broken |

## Hotfix 2 — Nov 17, 2026 (PR #38)
- **Reported by:** John ("this chat thing doesn't really work": the floating "Start a Conversation" button).
- **Causes (all pre-existing):**
  1. The sticky phone bar and the floating button appear only after mount but were not tagged `data-client-only`, so the prerender snapshot kept a lifeless copy of each next to the live one on about 59 pages. The dead floating button ignored clicks.
  2. The live button opened its panel on mouse hover only (no click, tap or keyboard), and a gap between button and panel closed it before the mouse arrived.
  3. On a first visit the cookie notice sat on top of the button.
- **Fix:**
  - both widgets are client-only (no dead copies);
  - the button opens on click, tap and keyboard, closes on Escape or an outside click, and the hover area is continuous;
  - the button sits above the cookie notice while it is showing;
  - it is relabelled "Call or Get an Estimate" (it was never a chat) and the panel offers "Call Direct" and "Get My Written Estimate";
  - `smoke:lp` now fails on any dead (non-React) link, button or form and covers three more pages.
- **Rollback point:** `main` at `f065876` (Release 3).
- **Gates:** tests 615/615 · build 346/346 · `seo:check` PASS · `smoke:lp` 15/15 · no dead controls on 16 pages at 390 and 1440 px · real-browser check of click, hover, tap and both links.

## Speed pass — Nov 17, 2026 (PR #39)
- **Approved by:** John ("Publish it", Nov 18).
- **Asked by:** John (SEO audit: desktop PageSpeed 65–79 on 10 pages, target 80).
- **Finding:** with Google Tag Manager, Facebook and TikTok unreachable (as in this build container), the same 10 pages scored 87–99 on desktop Lighthouse with 0–30 ms of blocking time. The audit's 500–900 ms of blocking time is those three scripts. Their loading was **not** changed (standing rule: nothing may weaken the pixels). The decision is in `docs/open-items.md`.
- **Changed (first-party only; no wording, layout, form or tracking change):**
  - **Hidden-on-arrival content.** 274 of 345 pages were delivered with some content at `opacity: 0` until JavaScript ran, 17 of them in the first screen: the whole `/about` hero, and hero labels on the homepage, `/roofing`, `/construction` and `/exterior-improvements`. The page-generation step (`scripts/prerender.mjs`) now writes entrance animations in their finished state. Result: 0 pages.
  - **Blog library.** The full blog library (1.2 MB of article text) no longer downloads on `/construction` and 20 service pages, or in the background on every other page. It loads only on blog, town, county and project pages, which use it.
  - **Icon file** 57 KB → 35 KB (138 repeated licence comments removed; notices kept in `/THIRD-PARTY-LICENSES.txt`).
  - **Images:**
    - `/certifications`: the two badge images, 85 KB → 16 KB;
    - `/construction`: a 104 KB photo shown as a thumbnail is now a 400 px file, and work-gallery photos load at the size of their tile (also on the homepage and Recent Projects);
    - `/exterior-improvements`: the hero was one 402 KB file, now AVIF/WebP at the width the screen needs;
    - `/financing`: the hero now has phone-sized versions (28 KB and 51 KB instead of 136 KB on small screens).
  - **Cache rules:** fonts one year; `/media/*` photos and the tartan texture 30 days (they had none). A photo replaced under the same file name reaches returning visitors within 30 days. Give a replacement photo a new file name to show it at once.
- **Measured here, before → after** (desktop Lighthouse, trackers unreachable, one run each; ±3 points is noise):

  | Page | Score | Largest paint |
  |---|---|---|
  | `/about` | 90 → 98 | 2.1 s → 1.1 s |
  | `/construction` | 87 → 91 | 2.1 s → 1.7 s |
  | `/careers` | 93 → 99 | 1.6 s → 0.9 s |
  | `/contact` | 93 → 96 | 1.6 s → 1.3 s |
  | `/exterior-improvements` | 88 → 90 | 2.0 s → 1.9 s |
  | `/roofing` | 90 → 91 | 1.8 s → 1.8 s |
  | `/certifications` | 99 → 99 | 1.0 s → 1.0 s |
  | `/community` | 92 → 92 | 1.7 s → 1.6 s |
  | `/financing` | 92 → 92 | 1.7 s → 1.7 s |
  | `/` | not measurable in this container (no largest-paint reading, same as the Phase 0 baseline) | |

  `/construction` page weight: 3.9 MB → 2.5 MB (uncompressed).
- **Guards added:** `smoke:lp` now fails if a tested page requests the blog library or delivers a hidden heading, and covers six more pages (21 in total); `src/test/bundle-boundaries.test.ts`.
- **Gates:** tests 622/622 · build 346/346 · `seo:check` PASS · `smoke:lp` 21/21 · all 345 pages loaded in a browser: 343 clean, 2 with a hydration error that is also present on `main` (see `docs/open-items.md`).
- **Rollback point:** `main` at `c1cf42e` (hotfix 2).

## Readability pass — Nov 18, 2026 (PR #40)
- **Approved by:** John ("Aprove", Nov 18).
- **Asked by:** John, with a phone screenshot of `/construction/renovations`: "Make sure we can always read the letters easily."
- **How it was checked:** a new tool, `npm run contrast:check`, records every line of text on a page, hides the text, photographs what is behind it and compares the two. One page per template (73 pages), phone and desktop. Before: 147 distinct lines under the AA threshold on the sample. After: see Gates.
- **Causes found, and the fix for each:**
  - **Photo heroes.** Each hero darkened its photo by a different amount (0.2 to 0.88) and its gold text was the dark gold meant for white pages. Gold text failed on 45 hero templates, white text on 25. All 28 photo heroes now share one treatment (`.hero-legible`): one dark layer that keeps white text at 4.5:1 even over a white pixel, a lighter gold, and a soft text shadow. On phones the layer is even; on wide screens the right side of the photo stays clearer.
  - **Gold text and outline buttons did not know what they sat on.** Three dark surface types were not recognised (photo heroes, the charcoal sections on Team, FAQ and the cost guides, the green gradient). Outline and text-only buttons were dark green everywhere unless each one was marked by hand: About's "Community Impact", the closing link on three landing pages and the Services closing button were dark green on dark. Both now take their colour from the surface. A white card inside a dark area goes back to dark ink (the form's "Privacy Policy" link was gold on white).
  - **Dark gold on tinted backgrounds.** `--gold-ink` went from 30% to 24% lightness so small gold labels reach 4.5:1 on the cream section backgrounds too.
  - **Single spots:** blog article category label (dark on dark), Storm Damage "Learn About Roof Repair" link (dark on dark), a paragraph on Design Services (dark on dark), gold labels on light cards on Construction and Home Additions, photo captions on gallery cards (five templates), the homepage division cards (white stats on a photo that faded to white), the breadcrumb's current page, newsletter small print.
- **Phone layout problems found on the way, and fixed:**
  - the sticky phone bar was see-through (its background class did not exist), so "Estimate" disappeared over dark photos;
  - county pages: a stats panel covered both hero buttons ("Start a … Project" and the phone number); town-service pages: it covered the trust lines;
  - Careers and Free Tools: the first line of the hero sat under the header;
  - Construction: the "One Company Advantage" card covered two stat boxes.
- **Gates (final build):** tests 635/635 · build 346/346 · `seo:check` PASS · `smoke:lp` 21/21 · all 345 pages loaded in a browser (the same 2 older hydration errors as before, see `docs/open-items.md`) · contrast audit: 147 distinct lines under the AA threshold on the first sample of 73 pages; the run on all 345 pages (phone and desktop) ended with 6, two of them under 3:1 (homepage project cards); those were fixed and the affected pages re-measured with none under 3:1. Three dimmed disabled buttons are ignored on purpose.
- **Second round, same day ("Anywhere in the website"):** the measurement was repeated on all 345 pages, phone and desktop (690 page loads), and on the open phone menu, the desktop dropdowns and open FAQ answers. Added fixes:
  - breadcrumbs were hidden under the header on phones on every page that has them (a spacing class cancelled the header offset); they now show below it;
  - phone menu: the small grey descriptions and section labels were 2.4–2.9:1, now above 7:1;
  - the faint step numerals ("01"–"06") on ten templates were 1.2:1 and faded further on hover, now 3.6:1;
  - small print at 20–45% opacity (blog dates and read time in the dark "insights" block, lightbox counter and captions, review-card labels, Storm Center note) raised to 65–85%;
  - last borderline labels: lighter gold on dark surfaces (64% lightness), blog article meta in full white, darker photo fades on the homepage division cards, the landing-page closing band, project heroes and Exterior Improvements cards.
  - found by the all-pages load check: the FAQ page was delivered showing "91 Google Reviews" instead of 158. The page snapshot had caught the count-up animation mid-count. Count-up numbers now carry their real value and the snapshot writes it, on every page.
- **Not changed:** dimmed disabled buttons ("Continue", "Back", "Get drive time") stay dimmed until they can be used; wording; forms; tracking; URLs.
- **Rollback point:** `main` at `c0dc760` (speed pass, confirmed live by the site health check).

## Conversion and UX audit fixes — Nov 18, 2026 (PR #41)
- **Approved by:** John ("aprove", Nov 18).
- **Asked by:** John (shared "Highlander website: conversion and UX audit", Nov 18).
- **Rollback point:** `main` at `a04a576` (Lovable's chimney-cricket article, on top of the readability pass `77c283f`, which the site health check showed live at 11:07 UTC).
- **Fixed (no decision needed):**
  - homepage scrolled sideways (page 4,102 px wide on desktop, 2,876 px on a phone): hidden "(opens in a new tab)" labels in the reviews carousel escaped it. The carousel now contains them;
  - "We saved your answers from earlier" appeared over empty fields: every form saved a draft even when nothing was typed. Drafts now save only once the visitor enters something, a blank draft is dropped, and the note shows only when answers were actually put back (all eight forms that use the shared draft helper);
  - form copy matched to the fields: "Name, email and phone are required" (the field is "Full name"); Roof Repair and Storm Damage said "four quick fields" for a three-field form;
  - `/construction`: the eight objection cards appeared twice (kept once, in "The Highlander Construction Standard"); step numbers ran 01, 02, 04, 06, 07, 10 (now 1–6; the same fix applies to every shortened step list on roofing and construction pages); "Some people need someone on the roof this week" replaced on construction pages with construction wording;
  - `/roofing`: two similar "what's going on with your roof" pickers; kept the one with five paths and the phone link;
  - a short 3-field form near the top of `/roofing/roof-replacement` and `/construction/additions` (their only form sat 88–89% of the way down). It reuses the existing form and the existing button names;
  - landing-page phone bar: "Get My Written Estimate" wrapped onto three lines; it now reads "Estimate", like the rest of the site.
- **Checked and not changed:**
  - "email is optional on the standard forms": it is not. Every form requires email (the check is in the form's validation, not the field's `required` attribute). Making it optional on the landing pages is a decision (below).
  - "no next step on /reviews, /about, /certifications": all three already have call and estimate buttons in the page body.
- **Gates:** tests 646/646 · build 347/347 prerendered · `seo:check` PASS · `smoke:lp` 21/21 · all 346 pages loaded in a browser (the same 2 older hydration errors, see `docs/open-items.md`) · no hidden content in delivered HTML · homepage width equals the screen at 375 and 1,425 px · two untouched visits to `/request-inspection` show no "saved your answers" note.
- **Decisions waiting:** `docs/open-items.md`, "From the Nov 18 conversion audit".

## Local SEO, top 20 and pages 21–50 — Nov 18, 2026 (PR #43)
- **Approved by:** John ("approved", Nov 18). Merged as `e1776a3` with Lovable idle (last Lovable activity 11:20 UTC).
- **Asked by:** John ("Highlander local SEO analysis and top 50 pages"). John is doing the top 20 pages himself; this covers 21–50 where real material exists.
- **Rollback point:** `main` at `0558765` (conversion audit fixes, confirmed live by the site health check at 12:22 UTC).
- **Changed:**
  - real documented jobs on the service pages they belong to (new `ProjectSpotlight`; every fact comes from `src/data/projects.ts`): cedar shake in Highlands on `/roofing/specialty` (#24); the Lake Glenville Brava re-roof on `/roofing/brava-synthetic` (#48); standing seam in Highlands on `/roofing/metal` (#43) and `/roofing/metal/cost` (#30); the Franklin addition on `/construction/additions` (#33); the Waynesville shingle replacement and the Highlands metal roof on `/roofing/residential` (#25);
  - town links (new `TownServiceLinks`, only pages in the sitemap): metal roofing by town on `/roofing/metal/cost` (#30); roof replacement by town on `/roofing-cost-western-nc` (#47);
  - `/construction/design` links to additions and renovations (#46).
- **Checked, no change needed:** town pages 21–44 already run about 2,000 words with roof-repair sections, local FAQs, their county hub and the nearest real project; `/roofing/metal` already links to cost and the town metal pages; `/contact` and `/request-inspection` left as they are ("protect").
- **Not done (needs material or a decision):** see `docs/open-items.md`, "Local SEO analysis".
- **Gates:** tests 652/652 · build 347/347 prerendered · `seo:check` PASS · `smoke:lp` 21/21 · no page errors on the 8 changed pages · contrast audit on the 8 pages, phone and desktop: 0 lines under the AA threshold.

### Top 20 pages — Nov 18, 2026 (same PR)
- **Asked by:** John ("go ahead and do all top 20 pages. For Sylva, let's have the Sylva town page being the main one … we need to have a good Waynesville presence").
- **Changed:**
  - homepage (#1): the hero buttons now sit inside the first screen on laptops (at 1240 × 800 they were below it). The desktop sub-line is one sentence; the H1 wording is unchanged. New "Most requested" row under the proof band links Franklin, roofing, roof repair, roof replacement, gutters and construction;
  - `/roofing/gutters` (#2): gutter work by town, linking eight town pages (there are no gutter town pages);
  - `/service-areas/franklin-nc` (#3): "Recent work in and near Franklin" (the Franklin addition plus the Highlands jobs, each labelled with its real town) and a link to the Macon County page. Every town page now links its county page (Asheville / Buncombe left out of scope);
  - `/roofing` (#4) and `/roofing/roof-replacement` (#8): the Waynesville shingle replacement and the Highlands metal roof, plus roof replacement by town; `/roofing/roof-repair` (#5) and `/roofing/storm-damage` (#12): roof repair by town;
  - `/construction/outdoor-living` (#7): the Sylva deck project and outdoor living by town; `/construction/renovations` (#9) and `/construction/siding` (#15): construction by town; `/construction` (#20): the Franklin addition and Sylva deck, plus construction by town;
  - `/service-areas/county/macon-county` (#14): one roofing and one construction job from the county (every county page gets the same, from `projects.ts`);
  - town × service pages (#6, #11, #17, #18, #19): the job list now leads with the matching real job (metal on metal pages, builds on construction pages), and no longer hides the job whose photo is the page's main image. Highlands metal now shows the Highlands standing seam roof first; Franklin construction shows the Franklin addition first;
  - **Waynesville (John: "one of the biggest markets in the region"):** `/service-areas/waynesville-nc/roof-replacement` and `/service-areas/waynesville-nc/metal-roofing` are now in Google's index and the sitemap, with hand-written local copy (Haywood County, 2,753 ft, freeze-thaw, the Main Street historic district, Frog Level, Lake Junaluska). The Waynesville job leads the project list. `/service-areas/waynesville-nc/roofing` has new hand-written copy but stays out of the index, because the Waynesville town page ("Waynesville, NC Roofing & Roof Repair") targets the same search; the same rule folded Franklin's roofing page into its town page. Waynesville is now a fifth "core town" in the test that limits which town × service pages can be indexed;
  - **Sylva:** `/service-areas/sylva-nc` is the main Sylva page. `/locations/sylva-nc` is retitled "Sylva Showroom & Office: Address, Hours, Directions" (no longer chasing "roofing Sylva") and links to "Roofers in Sylva, NC".
- **Checked, no change needed:** `/roofing/skylights` (#10) already links its towns; there is no documented VELUX job to show. `/service-areas/lake-glenville-nc` (#13) already shows the Lake Glenville Brava job. PR 42's title changes were not touched.
- **URLs:** none added, changed or removed. Two pages joined the sitemap.

## Project pages: hero and layout — Nov 18, 2026 (PR #44)
- **Approved by:** John ("It's approved", Nov 18). Merged as `c6080da` with Lovable idle (last Lovable activity 11:20 UTC).
- **Asked by:** John ("when I click on a project, the hero and those pages are a little weird. Fix the hero in all of the pages and make sure those pages are better, well put together").
- **Rollback point:** `main` at `e1776a3` (local SEO top 20, confirmed live by the site health check at 15:52 UTC).
- **Found:**
  - an empty band of about 170 px between the breadcrumbs and the photo: a site-wide header-spacing rule padded the hero a second time;
  - the photo was a darkened, cropped full-width strip (the Highlands metal roof showed as a dark patch);
  - the same facts appeared three times (hero, an "at a glance" table, the sidebar);
  - two "local page" boxes, three similar call-to-action bands, and the photos sat near the bottom, after the blog links.
- **Changed (all six `/projects/*` pages):**
  - new hero: the whole photo in a frame beside the title, a one-line highlight, four fact tiles (scope, duration, elevation, county) and the estimate and phone buttons. Photo, title and buttons now fit in the first screen on desktop;
  - page order: outcome → before/after → project photos → the write-up (summary, challenge, work performed, materials, steps) with a sticky details panel → one local next-step box → related jobs → related articles → closing call to action;
  - removed the duplicate table, the second local box and the extra call-to-action band; tidied heading sizes on cards;
  - every fact still comes from `src/data/projects.ts`. No copy was added beyond section headings.
- `/recent-projects` hero: same framed-photo layout (the photo was washed out behind a white haze, with header space doubled) and a one-sentence intro.
- The town link on project pages reads "Roofing & construction in {town}, NC" (it said "Roofing" on construction jobs too).
- **Gates:** tests 663/663 · build 347/347 prerendered · `seo:check` PASS · `smoke:lp` 21/21 · the 7 changed pages: no page errors, no sideways scroll · contrast audit, phone and desktop: 0 lines under the AA threshold · lint clean on changed files.

## 404 fix guide — Nov 19, 2026 (PR #46)
- **Approved by:** John ("approvws", Nov 19). Merged as `1699dd5` with Lovable idle (last Lovable activity 15:23 UTC, the moss article, merged into this branch first).
- **Asked by:** John (shared "Highlander website: how to fix the Page Not Found pages", 22 missing pages, audit of 19 Nov).
- **Rollback point:** `main` at `73fef61` (Lovable's moss article on top of the project pages release).
- **Includes draft PR #45** (another Claude session): merged into this branch and checked against the guide's Part 2. Its front-desk changes (design option, "Anything else they need?") come along unchanged.
- **Built (15 of 22 addresses):**
  - Group A: `/construction/kitchen-remodeling`, `/construction/bathroom-remodeling`, `/roofing/property-managers` (indexable), `/lp/handyman`, `/lp/gutters` (noindex). Fixed against the spec: titles, H1s, descriptions and the 5 FAQs on each page; a "mountain homes" section and "Where we work" town links; the kitchen page's unconfirmed "6 to 10 weeks" timeline removed; company reviews shown on kitchen and bath (John, Nov 18: regular reviews are fine on construction). Linked from `/construction`, `/construction/design`, `/roofing` and `/roofing/commercial`.
  - Group C: `/lp/additions` and `/lp/renovations` (noindex, form first, leads routed as construction, real Franklin addition and interior photos, site footer).
  - Group D: `/service-areas/maggie-valley-nc`, `whittier-nc`, `tuckasegee-nc`, `clyde-nc`, `canton-nc`. Elevations and geography from public sources (Wikipedia / USGS). 5 hand-written FAQs each. No Highlander job is claimed in these towns; each shows the nearest real jobs labelled with their true town. Added to the Haywood and Jackson County pages, the nearby-town links, and the Sylva showroom as nearest office.
  - Group E: `/service-areas/waynesville-nc/gutters`, `/waynesville-nc/handyman`, `/franklin-nc/gutters`, `/highlands-nc/gutters`, `/cashiers-nc/gutters` (hand-written, indexable). Linked from their town pages, `/roofing/gutters` and `/construction/handyman`.
- **Part 7:** `/service-areas/waynesville-nc/roof-repair` (new hand-written page) and `/service-areas/waynesville-nc/roofing` are now indexable and in the sitemap; `/locations/sylva-nc` kept in the sitemap (see below); Otto title "Roofing & Construction in Otto, NC | Highlander"; handyman sections on the Waynesville, Sylva and Bryson City town pages.
- **Not built (waiting on facts):** `/roofing/roof-care-plans` and `/lp/roof-check` (Luke: plan details, prices, whether the check is free), `/lp/design-gift` (Luke: whether the offer runs), `/lp/kitchens-baths` (no real kitchen or bath photos yet). See `docs/open-items.md`.
- **Differences from the guide, and why:**
  - descriptions say "written estimate" instead of "free inspection / free consultation / free estimate" (site rule: no "free inspection"; "free estimate" only where already approved);
  - the 5 new town pages use the standard town headline ("<Town>, NC Roofing Contractor & Builder"), because a test keeps custom headlines to the core towns;
  - the Franklin gutters page is titled "Gutter Installation & Guards in Franklin, NC | Highlander" (the guide's title duplicated an existing blog post title);
  - no new form fields (number of properties, "what do you want to add?"): forms stay as they are; the visitor can say it in the message;
  - `/locations/sylva-nc` stays in the sitemap: it is the Google Business Profile URL and a legacy redirect target, the site's checks require every indexable page in the sitemap, and its Nov 18 retitle ("Sylva Showroom & Office: Address, Hours, Directions") already stops it competing with the Sylva town page;
  - the image without alt text that the audit found is not in the site's own HTML; it is added in the browser by a third-party script (tracking pixel or widget), which stays untouched.

## Google review count — Nov 19, 2026 (PR #47)
- **Approved by:** John ("don't stop until it's all concluded", Nov 19). Merged as `f86aaf2` with Lovable idle (last activity 17:21 UTC: sitemap resubmitted to Search Console, 234 pages, 0 errors).
- **Rollback point:** `main` at `3a77e6f`.
- **Asked by:** John's 404 fix guide (HL-063: "replace 158 with the current Google number everywhere").
- **Source:** the public Google Business Profile listings, read on Nov 19: Franklin 4.8 from 178 reviews, Sylva 5.0 from 30 reviews.
- **Changed:** `src/data/business.ts` (the one place the figure is stored): 178 reviews, verified 2026-11-19; Sylva location 30. The static page shell (`index.html`) and `llms.txt` follow. Every badge, the JSON-LD rating and the "as of" label (now "November 2026") read the shared value.
- **Gates:** tests 683/683 · build 395/395 prerendered · `seo:check` PASS · `smoke:lp` 25/25 · no "158" left in the built site.

## Roof check landing page — Nov 19, 2026 (PR #48)
- **Approved by:** John (his Nov 19 decisions, plus "don't stop until it's all concluded"). Merged as `56760c8`; `main` had not moved since `f86aaf2`, so Lovable was idle.
- **Rollback point:** `main` at `f86aaf2`.
- **Asked by:** John (Nov 19): "remove the roof care plans, the roof check isn't free, no on the Christmas design and no on the kitchen and baths".
- **Built:** `/lp/roof-check` (noindex, not in the sitemap): "Away for the Winter? We'll Check Your Roof and Send You Photos". A paid visit; no price on the page, the office gives it on the call. Checks the roof surface, flashing, gutters, signs of leaks and storm damage; photos sent to the owner; a written scope and price before any repair. Form preselects roof repair; leads route as roofing.
- **Dropped (not built):** `/roofing/roof-care-plans`, `/lp/design-gift`, `/lp/kitchens-baths`. Nothing on the site linked to them, so no redirects are needed.

## Front desk → JobTread notes: more room — Nov 20, 2026 (PR #49)
- **Approved by:** John ("Approved", Nov 20). Merged as `7d7b974` with Lovable idle (last Lovable activity 14:08 UTC; `main` unchanged at `af8ba1a`).
- **Rollback point:** `main` at `af8ba1a`.
- **Asked by:** John (Nov 20): JobTread's Job Notes field holds 1,024 characters and the front desk was losing what they typed; "it needs to have more space".
- **What was wrong:** the sync cut the notes to 1,000 characters from the bottom, so the appointment, address and access lines were the first to go. 14 of the 28 real front-desk leads (Nov 3–18) had lost text.
- **Changed (only `supabase/functions/jobtread-sync`):**
  - Long notes are written whole, in order, across **Job Notes → Job Notes 2 → Job Notes 3 …** (extra Job text fields found by name in JobTread). Each part ends "(continued in …)".
  - Fallback when those fields don't exist or run out: Job Notes keeps every appointment, contact, property, access and attachment line; only typed paragraphs are shortened. The complete notes go in a pinned, team-only "Full lead notes" comment on the job. If the comment fails, the lead still syncs and a SYNC NOTE says why.
  - Front-desk calls say repeated text once: the caller's own phone/email pasted into the details, appointment notes that repeat the details, timing listed twice.
  - Unchanged: Job Description never written (QuickBooks), short notes as before, form fields, matching, job names.
- **Needed in JobTread (Highlander admin):** add Job custom fields, type Text, named "Job Notes 2" and "Job Notes 3".
- **Gates:** tests 698/698 · Deno function tests: no new failures (same 8 pre-existing) · `deno check` and `tsc` clean · build · `seo:check` PASS · `smoke:lp` 26/26.
- **To verify after release:** on the first long front-desk lead, `jobtread_progress` should show `notesSpread` (extra fields used) or `fullNotesCommentId` (comment posted), and `jobtread_error_message` should be empty.

## Reviews, review dates, breadcrumbs, callback popup — Nov 21, 2026 (PR #50)
- **Approved by:** John ("Do it", Nov 21, in reply to the release request). Merged as `0a0567b` with Lovable idle (last Lovable activity 17:13 UTC Nov 20; `main` unchanged at `7d7b974`).
- **Rollback point:** `main` at `7d7b974`.
- **Asked by:** John (Nov 20–21): reviews rotating and up to date ("just the public reviews and good ones"), no dates on reviews, breadcrumbs broken on phones, callback popup at the bottom of the phone screen.
- **Reviews:** 116 public 5-star Google reviews from Highlander's Nov 20 list added verbatim (`src/data/google-reviews-public.json`); 117 on the site. Left off: 8 flagged, 3 with emoji lost in the PDF, 1 warranty-style claim, duplicates, texts ≤20 characters. Rotated daily per page; no dates shown anywhere; Review JSON-LD has no `datePublished`. Count fallback 179 (2026-11-20).
- **Dormant daily Google import:** `google-reviews-sync` edge function + migration `20261120180000_google_reviews.sql` (tables, daily cron). Answers "Not connected" until Google secrets are added (`docs/google-reviews-setup.md`).
- **Mobile:** breadcrumbs hidden on phones (BreadcrumbList JSON-LD unchanged), one line on tablet/desktop; 112px tablet gap closed (empty notifications region no longer padded); callback popup centred on every screen; cookie notice stacks and fits above the call bar, under popups.
- **Gates:** tests 725/725 · build 397/397 prerendered · `seo:check` PASS · `smoke:lp` 26/26.
- **To verify after release:** Lovable pulls `0a0567b`; `site_health_checks.build_commit` = `0a0567b`; tables `google_reviews` / `google_review_summary` exist (migration applied).

## Construction & Design plan, Phases 1–5 — Nov 21–23, 2026 (PRs #51–#55)
- **Approved by:** John. Phase 1 "Approved" (Nov 22, merged `315f1f97`). Phase 2 "approved, dont stop until everything is finished" (Nov 22, merged `6c476b4d`). Phases 3–5 merged under that instruction once every gate passed, with Lovable idle: #53 `52614616`, #54 `dc21d838`, #55 (this release).
- **Phase 1 (#51):** -16.3★ counter fix; one CTA wording ("Get My Written Scope"); one intake path; sticky call bar on construction pages; `call_click` and `form_submit` events (`docs/tracking.md`); schema checks (`npm run schema:check`); dead `#structural` link fixed; Franklin number on every showroom; callback "as soon as possible during business hours".
- **Phase 2 (#52):** construction template (`src/components/construction-page`, content in `src/content/construction`, `docs/construction-template.md`); `/construction` hub at about a fifth of its old length.
- **Phase 3 (#53):** additions, screened porches (new), decks (new), kitchen, bath, outdoor-living mini-hub. `/construction/decks` 301 removed (now a page); old porch URLs 301 to `/construction/screened-porches`.
- **Phase 4 (#54):** design rewrite ("Plan Before You Build", paid-design wording once), renovations, basements (new), roof + addition (new); `#basements` links now go to `/construction/basements`.
- **Phase 5 (#55):** Franklin, Highlands, Cashiers construction town pages on the template; new Sylva construction page (indexable); roof + addition line on `/roofing`, `/roofing/roof-replacement`, `/roofing/residential`, `/roofing/skylights`; construction blog posts open with a link to their service page; footer, menu, `/services` and sitemap list every new page.
- **Rules kept:** no prices until Luke approves (cost sections hidden); no "free" visit until confirmed (`FIRST_VISIT_FREE`); generated kitchen/bath/renovation/basement images always labelled "Design example"; construction reviews never padded with roofing reviews; no existing URL broken.
- **To verify after release:** `site_health_checks.build_commit` = the #55 merge commit; `/construction/decks`, `/construction/screened-porches`, `/construction/basements`, `/construction/roof-and-addition` and `/service-areas/sylva-nc/construction` return 200; `/screened-porches` returns 301 to `/construction/screened-porches`.


## Four approved article guides — December 15, 2026 (PR #78)
- Approved by John in chat, with exact unsuffixed URLs: `/blog/ridge-cap-options`, `/blog/copper-gutters-patina`, `/blog/deck-railing-code-nc`, `/blog/written-roofing-estimate`.
- Pre-release live rollback point: commit `272866729c2e872e668d35cea96dcbc9100170d4`, Netlify deploy `6b219077fb919ddc67c27dde` (read from the live build-info response before release).
- Four distinct generated illustrative covers, 1440×960 WebP under 200 KB each, bundled in `src/assets/blog/`; none is represented as a Highlander project photo.
- Every supplied non-anchor destination retained; all Highlander destinations resolve live with no redirect hops. Twelve external destinations deny automated access and two time out; original addresses remain unchanged.
- Verification: 951 regression tests passed; all four pages and actual clickable destinations verified at 1280px, plus page layout at 390px, 768px and 1920px; source-title repeated word corrected and exact rendered-copy lint passed.
- Release remains conditional on the corrected head passing strict production/SEO checks and Netlify deployment; Search Console submission follows live URL and sitemap verification.


## December 17 approved flashing article — PR preparation only

John approved “Step Flashing vs Counter Flashing: What Each Does” at `/blog/step-flashing-vs-counter-flashing`. The unsupported CertainTeed/VELUX/James Hardie contractor-certification sentence was removed. All 22 unique non-anchor supplied links are retained, including Arosbid in its original estimate paragraph. The existing page supplies the table of contents and FAQ section.

Cover: AI-generated illustrative roofing detail, not a Highlander project photograph; 1440 × 960 WebP, 196644 bytes, bundled through the existing article image import. Prompt: photorealistic WNC brick-chimney sidewall detail, dimensional shingles, layered galvanized step and counter flashing, natural daylight, forested ridgelines, no text/logos/people, straight roof and metal edges. Visually reviewed as an editorial illustration, not an installation diagram.

Pre-release rollback point: live commit `b2997e2f9d015b71489e0f07cfb8ff2430bb178c`, deploy `6b22983ca8b8d247d6ea2cea`. No merge or production deployment requested in this task. Building-code and Maps destinations may block automated checks; preserve supplied addresses rather than claiming these are broken.

Preparation checks: 46 focused article/backlink tests passed; changed-source lint passed; isolated browser checks passed at 390, 768, 1280 and 1920 pixels with a loaded cover, every supplied clickable destination, FAQs and no horizontal overflow. All eight Highlander destinations returned 200; 18 of 21 HTTPS destinations returned 200 after redirects, while two ICC code pages and Google Maps returned 403 to automated checks. No external source address was changed. Existing development warnings from StickyMobileCTA remain outside this article-only scope. Full-suite/production SEO results will be recorded on the PR.

## December 21 BabyLoveGrowth batch — six articles

John asked for every BabyLoveGrowth article to be live. Published at their upload filenames: `/blog/exposed-fastener-leaks`, `/blog/log-home-roof-insulation`, `/blog/open-vs-closed-valleys`, `/blog/porch-roofing-materials`, `/blog/climate-resilient-roofing`, `/blog/log-home-addition` (dated 2026-12-21). The half-round vs K-style upload repeats the live `/blog/half-round-vs-k-style-gutters` article, so its BabyLoveGrowth URL `/blog/half-round-vs-k-style` 301s there in one hop instead of publishing duplicate content.

Edits: removed every unsupported CertainTeed/VELUX/James Hardie contractor-certification sentence; replaced banned "architectural" wording with "dimensional"; BabyLoveGrowth CTA blocks converted to the site's link-line format; table of contents and FAQ moved to the page's own components. All supplied links kept, including partner links (domanbygg.se, yesper.ai, surfacesgalore.com, now guarded in partner-backlinks.test.ts). Every Highlander link resolves live with no hops.

Covers: BabyLoveGrowth's hero images have the article title baked in, which would clash with the page H1, so each cover is a text-free BabyLoveGrowth photo from the same article (or a text-free crop of its hero), 1280 × 720 WebP under 190 KB, bundled through image imports.

Checks: 1029 tests passed; production build passed.

## December 22 thin-post merge (HL-117) — PR, not released

John approved the list in chat on Dec 22: twelve short blog posts (8 clicks in total, Aug 21 to Dec 20) now 301 in one hop to a stronger page. The list is `BLOG_CONSOLIDATIONS` in `src/data/blogs.ts`.

- Text kept: the "skylight, flashing or something else" check moved to `/blog/skylight-leak-repair`; the early attic signs moved to `/blog/roof-leaks-in-rain`.
- Links to the merged posts in other articles now go straight to a live page, with the wording matched to it. Drainage links go to `/blog/downspout-extensions-vs-drains`.
- Fixed two older redirects: the Bryson City and Waynesville "repair vs replacement" posts went to the Highlands page; they now go to their own town pages.
- Sitemap: 203 URLs. Redirect sitemap: 206.
- Gates: tests 1033/1033, build, 258 pages prerendered, `seo:check` all PASS. `perf:check` not run.
- Rollback point: `main` at `2654718`. Record the live deploy ID before release.

### December 22 follow-up before release (PR #84)
Merged with PRs #86 and #87. Opened the six links that block automated checks in a real browser: all work. Fixed sentences broken by a brand-name replacement, removed duplicated widget links, and matched the map line to the other posts. Rollback point: live commit `e10d564`, deploy `6b2add310712a9c02d069a7d`.
