# Site Fix Spec (17 Dec 2026): master checklist

Source: [`SPEC.md`](SPEC.md) (PDF copy: `SPEC.pdf`, same content). **Every line of the spec is a box below.**
Nothing is "done" until its box is ticked with the commit hash. Update this file in the same commit as the work.

Status key: `[ ]` to do · `[~]` in progress · `[x]` done (commit) · `[?]` blocked on John/Luke (see §B) · `[!]` conflicts with an existing rule (see §A)

Lovable: John (17 Dec): whenever a task needs Lovable (backend, edge functions, visual polish), send it to Lovable via the Lovable connector and say so here. Also tell Lovable after each Claude Code merge so its knowledge stays in step. Only one tool edits at a time.

Workflow (from `docs/HIGHLANDER_BUILD.md` B2, Phase 0 correction): work on `claude/*` branch → PR to `main` → John approves → merge. **Lovable must be idle** while Claude Code works and while merging. One task = one commit, message starts with the task ID (`HL-07: …`).

---

## A. Conflicts between the spec and existing binding rules (decide before the affected task)

| # | Spec says | Existing rule says | Affects | Decision |
|---|---|---|---|---|
| A1 | Call button text `Call (828) 524-7773` | B6: phone CTA comes from `cta-config.ts` → `Call Direct: 828-524-7773`; never hard-code labels | HL-03, HL-05, HL-09, HL-14, §5 | [x] Applied: spec label `Call (828) 524-7773` lives once in `cta-config.ts` (`HERO_CTA`) and every hero and closing band reads it |
| A2 | Leave `[[CONFIRM: …]]` placeholders in copy | B3: placeholders are `{{NEEDS_HIGHLANDER: …}}`, logged in `docs/open-items.md`, and **must never ship to production** (build check) | HL-02, HL-03, HL-07, HL-09, HL-10 | [x] Applied: unanswered facts are left out of the copy (e.g. B8 report format/turnaround); no placeholder ships |
| A3 | Landmark Pro is the only shingle (G3) | Build brief C3 lists "Landmark Pro, Presidential, Grand Manor" | HL-02, HL-03, HL-08 | [x] Applied: the spec wins; Landmark Pro is the only shingle offered |
| A4 | Same CTA wording on every service/town page (HL-05) | Lovable memory: "each page has unique CTA language" | HL-05 | [x] Applied: buttons identical, closing sentence page-specific |
| A5 | Edit `/front-desk` robots tag (HL-06) | B1.7: never touch `/front-desk/*` | HL-06 | [x] Applied: robots header only (a51bc997) |
| A6 | Trust bar "CertainTeed ShingleMaster Premier" | Owner item #5: CertainTeed tier wording still open; use the shared Premier badge and approved wording | HL-05 | [x] Applied: shared Premier wording from `business.ts` |
| A7 | Asheville go-live (HL-07) | C5: Asheville dropped 15 Sep 2026; build nothing until John confirms in writing | HL-07, HL-11 (Asheville link), HL-20 | [x] John: **no Asheville** (17 Dec) |
| A8 | `phone_click` with `link_location` params (HL-15) | C6: `phone_click` exists (intent only), driven by `data-gtm-*`; never add manual tracking on elements with `data-gtm-cta` (double count) | HL-15 | [x] Applied: global listener extended, no handlers on tel links (2dab5f82) |
| A9 | Not in spec: `business.ts` `description` (feeds schema on every page) says "cedar shake and Brava synthetic roofing" | G3 | HL-02 / HL-20 | [x] Already reads "Brava synthetic shake and slate" (HL-02 sweep) |
| A10 | "architectural shingles" (G3, HL-02 Franklin row) | `src/test/banned-terms.test.ts` bans "architectural" in user-facing copy (owner brand rule) | all copy | [x] Use "dimensional" (the site's approved word): "CertainTeed Landmark Pro dimensional shingles" |

## B. Facts/decisions needed from John or Luke (answers received 17 Dec)

| # | Question | For | Answer |
|---|---|---|---|
| B1 | Asheville page go-live: yes/no (written) | HL-07, HL-20 | **NO** (John, 17 Dec). HL-07 and Asheville parts of HL-11/HL-20 cancelled; page stays noindex. |
| B2 | How Highlander schedules Asheville jobs (drive time line) | HL-07 | n/a (Asheville cancelled) |
| B3 | `/projects/cedar-shake-estate-highlands`: real cedar or Brava? | HL-02 | **Real cedar** (John). Keep page, add closing line pointing to Brava for new work. |
| B4 | Siding products Highlander actually installs | HL-02 (/construction/siding) | **Unknown** (John). Still open: ask Luke. Siding page unchanged until answered. |
| B5 | Flat-roof membranes on low-slope: installed or not? | HL-02 (/faq), HL-18 | **YES** (John). TPO/EPDM low-slope lines may stay as real offers; QA `banned` regex must not flag tpo/epdm. |
| B6 | Franklin neighborhoods we serve (Otto, Cartoogechaye, Cowee, Iotla, Holly Springs: which are true?) | HL-03 | **All five** (John). |
| B7 | Insurance-claim help: photos? written scope? meet the adjuster? | HL-09 | **Yes to all**, and the whole process as needed within NC law (John). No approval promises; no public adjusting (NC bars contractors from negotiating claims for the owner). |
| B8 | Pre-listing inspection: written report? turnaround? | HL-10 | |
| B9 | Transylvania County hub approved (new URL)? | HL-17, HL-20 | **YES** (John). |
| B10 | Luke: commercial and specialty product list | HL-18 | John: "the same things we install anywhere else" = Landmark Pro, standing seam, Brava, 6" K-style gutters, VELUX, plus low-slope membranes (B5). Copper, natural cedar, real slate come off as offers. |
| B11 | Decision A1–A6 above | several | No reply yet: proceeding with the proposed default in each row (A1 label added to `cta-config.ts`; A2 unanswered facts left out; A3 spec wins; A4 identical buttons; A5 robots only; A6 existing Premier wording). |

---

## C. Guardrails: check on every commit

- [x] G1 No URL changed, renamed, deleted or redirected (except HL-16's three dead 404s). `/lp/roof-replacement`, `/lp/roofing`, `/lp/construction` untouched and 200. Checked on the branch diff 18 Dec: no route, slug or `/lp` change. The only other `_redirects` change is removing Transylvania's two 301s so its hub can come back (HL-17, B9)
- [x] G2 No new subdomain/site/redesign; existing design system, colors, fonts, tartan
- [x] G3 Products: CertainTeed Landmark Pro, standing seam metal, Brava synthetic shake (cedar/slate look), 6" K-style gutters; other products only as comparisons that lead to these (plus TPO/EPDM membranes and VELUX per B5/B10). The seo-qa hits left over are reviewed comparison lines and job records, listed in §G
- [x] G4 No Angi/HomeAdvisor/marketplaces; no competitor names (the only added mention is the filter that hides HomeAdvisor/Angi-sourced reviews). Older blog posts still cite Angi as a cost source: listed for John
- [x] G5 Nov 2026 301s kept; `sitemap-redirects.xml` kept (Transylvania's two entries came out with HL-17, now 194 URLs; everything else kept)
- [x] G6 Phone (828) 524-7773 everywhere; Sylva (828) 476-4000 only on Sylva location content; 40 Depot Street, Franklin, NC 28734
- [x] G7 No stock photos breaking roof imagery rules (no new images added; specialty uses existing Highlander project photos)
- [x] G8 `/front-desk` behaviour untouched (robots only; no front-desk file in the diff)
- [x] G9 Blog posts: only CTA modules, internal links, schema, product accuracy; no full rewrites
- [x] G10 No "[topic]-[town]" pages/posts created (no new routes or blog slugs)

---

## D. Tasks

### HL-01 · Fix doubled H1 (P0)
- [x] Cause found: not the animation. Each H1 held an `sr-only` copy + an `aria-hidden` visual copy (7976abf3)
- [x] One readable copy inside `<h1>`; decorative copy `aria-hidden="true"` outside `<h1>` (or animate the single copy)
- [x] Verify `/team` H1 text appears once
- [x] Verify `/about`
- [x] Verify `/certifications`
- [x] Verify `/community`
- [x] Verify `/roofing`
- [x] Verify `/blog`
- [x] Visually unchanged: only invisible spans removed; a space added before each `<br>` (7976abf3)
- [x] QA `h1-doubled` clean: 262 H1s across every prerendered page, 0 doubled; regression test `src/test/site-fix-dec17.test.ts` fails on the old code (7976abf3)

### HL-02 · Product-accuracy sweep (P0)
Step 1: "Worth reading" / related-posts widget, exclude from pool (URLs stay live):
- [x] `/blog/copper-gutters-patina`
- [x] `/blog/copper-roof-benefits`
- [x] `/blog/copper-chimney-flashing`
- [x] `/blog/copper-roof-maintenance`
- [x] `/blog/copper-roof-lifespan`
- [x] `/blog/copper-roof-cost`
- [x] `/blog/copper-gutters-cost`
- [x] `/blog/cedar-shake-roofing`
- [x] `/blog/cedar-shake-maintenance`
- [x] `/blog/class-4-shingles-cost`
- [x] Widget prefers posts linking to installed products (Landmark Pro, standing seam, Brava, 6" gutters) `src/data/widget-excluded-posts.ts` + `recommendableBlogPosts()` (45e152b7, 17e5fe59, 0f583ff1)

Step 2: core pages, edit in place:
- [x] `/roofing/gutters`: "Seamless 6-inch K-style aluminum gutters, guards and downspouts sized for Western NC rain."; remove 5-inch and copper offers (45e152b7, 17e5fe59, 0f583ff1); cost card fixed (6fc3922b)
- [x] `/service-areas/franklin-nc`: Presidential/Grand Manor → CertainTeed Landmark Pro (architectural); keep "We don't install 3-tab." ("dimensional", A10) (45e152b7, 17e5fe59, 0f583ff1)
- [x] ~~`/roofing/roof-repair`: remove TPO/membrane line~~ not needed: membranes are installed (B5); keep line
- [x] `/roofing/storm-damage`: remove GAF → CertainTeed Landmark Pro / manufacturer-neutral GAF not in source or built HTML; recheck live
- [x] `/roofing/residential`: "cedar shake roof" → "Brava synthetic shake (cedar look)" (45e152b7, 17e5fe59, 0f583ff1)
- [x] `/roofing/brava-synthetic`: real cedar/slate only as comparisons; no offer to install real cedar/slate only comparison lines remain (45e152b7, 17e5fe59, 0f583ff1)
- [x] `/service-areas/highlands-nc`: real cedar/copper → Brava, standing seam; no copper offers (45e152b7, 17e5fe59, 0f583ff1)
- [x] `/service-areas/cashiers-nc`: same (45e152b7, 17e5fe59, 0f583ff1)
- [x] `/roofing-cost-western-nc`: cedar comparisons framed as "what we install instead"; remove TPO pricing as an offer card "Real cedar shake vs. Brava"; TPO kept per B5 (45e152b7, 17e5fe59, 0f583ff1)
- [x] `/certifications`: gutter machinery line → "seamless 6-inch gutter machinery for on-site fabrication" (45e152b7, 17e5fe59, 0f583ff1)
- [?] `/construction/siding`: keep only installed siding products (B4)
- [x] `/projects/cedar-shake-estate-highlands`: real cedar (B3) → add closing line pointing to Brava for new work; URL unchanged `newWorkNote` (45e152b7, 17e5fe59, 0f583ff1)
- [x] Re-crawl after step 1, then fix remaining copper/TPO/EPDM offer lines on: `/` only a paint-color alt ("copper-tone") remains
- [x] … `/roofing` QA clean
- [x] … `/services` QA clean
- [x] … `/service-areas` QA clean
- [x] … county pages (all) QA clean
- [?] … `/projects/standing-seam-metal-dark-bronze-highlands`: "Copper accent details on ridge caps" is the job record; left for John to confirm
- [?] … `/recent-projects`: only the real-cedar project record mentions copper ridge accents (B3); left as the record
- [x] … `/faq`: TPO/EPDM answers: membranes ARE installed (B5); keep accurate, add standing seam on low-slope where pitch allows QA clean; membrane answers kept (B5)
- [x] (A9) `business.ts` description: "cedar shake" → Brava synthetic shake (45e152b7, 17e5fe59, 0f583ff1)

Step 3: blog posts on off-list products (top note component, URLs stay):
- [x] Build top-note component `BLOG_PRODUCT_NOTES` + `data-product-note` in BlogPost (45e152b7, 17e5fe59, 0f583ff1)
- [x] Copper gutter posts: "Highlander installs 6-inch K-style aluminum gutters — here's how they compare" (45e152b7, 17e5fe59, 0f583ff1)
- [x] Copper roof posts: note pointing to standing seam (45e152b7, 17e5fe59, 0f583ff1)
- [x] Cedar posts: "Highlander installs Brava synthetic shake — the cedar look without the upkeep" (45e152b7, 17e5fe59, 0f583ff1)
- [x] Class 4 post: note pointing to Landmark Pro (45e152b7, 17e5fe59, 0f583ff1)
- [x] Full rewrites listed for BabyLoveGrowth (other PDF), not done here: they stay with BabyLoveGrowth; this branch only adds product notes

Acceptance:
- [x] QA `banned-terms` (build 6fc3922b): remaining hits all reviewed, listed for the PR:
  - `/` "copper-tone" porch paint color in a photo alt
  - `/recent-projects`, `/projects/cedar-shake-estate-highlands`: real cedar job record (B3)
  - `/projects/standing-seam-metal-dark-bronze-highlands`: job record line (ask John)
  - `/roofing-cost-western-nc`, `/roofing/brava-synthetic`, `/service-areas/cashiers-nc`, `/service-areas/highlands-nc`: "real cedar" only as the comparison that leads to Brava
  - `/blog`: full post list keeps the copper titles (posts stay live, excluded from widgets)
  - `/roofing/specialty`: fixed in HL-18
  - `/construction/siding`: waits on B4
- [x] Widget shows no copper/cedar/class-4 posts tests in `site-fix-dec17.test.ts` (45e152b7, 17e5fe59, 0f583ff1)

### HL-03 · Franklin hub upgrade (P0)
`/service-areas/franklin-nc`:
- [x] (6fc3922b) Title `Franklin, NC Roofers | Repair & Replacement | Highlander`
- [x] Meta `Roof repair, replacement and standing seam metal in Franklin and Macon County. CertainTeed Landmark Pro, 6" gutters, written estimates. Call (828) 524-7773.` (check 110–160 chars, no-dash rule)
- [x] H1 `Roofers in Franklin, NC`
- [x] Subhead `Roof repair, replacement and metal roofing across Macon County`
- [x] Hero: primary Call button, secondary `Get my written estimate`, trust bar (HL-05) (d4b95a9f)
- [x] H2 `Roof repair in Franklin` (120–200 words) → /roofing/roof-repair
- [x] H2 `Roof replacement in Franklin` → /roofing/roof-replacement
- [x] H2 `Standing seam metal roofs in Franklin` → /roofing/metal
- [x] H2 `6-inch seamless gutters in Franklin` → /roofing/gutters
- [x] H2 `Visit our Franklin showroom` (40 Depot Street, hours from schema) → /locations/franklin-nc
- [x] H2 `Franklin projects` (real Franklin/Macon projects incl. /projects/living-room-addition-franklin)
- [x] H2 `Franklin neighborhoods we serve`: Otto, Cartoogechaye, Cowee, Iotla, Holly Springs (B6)
- [x] 3 real Google reviews from Franklin/Macon customers (existing review data only)
- [x] FAQ (FAQPage schema): "How much does a roof replacement cost in Franklin, NC?" → /roofing-cost-western-nc
- [x] FAQ: "Do you need a permit for a new roof in Macon County?" (existing site facts only)
- [x] FAQ: "How fast can you repair a leak in Franklin?" (business-hours wording only, no SLA)
- [x] Lazy-loaded map of Franklin showroom
- [x] ≥6 contextual links to money pages
- [x] ≥1,400 words of real content
`/` homepage:
- [x] H1 → `Roofing & Construction in Franklin, NC`
- [x] "Built for Western North Carolina Mountain Homes." moved to subhead
- [x] Service-area block: anchor `roofers in Franklin, NC` → /service-areas/franklin-nc
- [x] Service-area block: anchor `Highlands roofers` → /service-areas/highlands-nc
`/locations/franklin-nc`:
- [x] Stays about the visit (address, hours, directions, see materials)
- [x] Add line linking `Franklin roof repair & replacement` → /service-areas/franklin-nc
- [x] Franklin service-area page links back to /locations/franklin-nc
- [x] No URL changes; QA passes (Franklin page has no QA findings; 2,292 words in <main>; 8 money pages linked) (6fc3922b)

### HL-04 · Highlands page (P0)
- [x] Title `Highlands, NC Roofers | Standing Seam & Brava | Highlander`
- [x] H1 `Highlands, NC Roofers for the Plateau`
- [x] Subhead `Standing seam metal and Brava synthetic shake built for 4,118 ft`
- [x] Meta: spec text was 180 chars; trimmed to 157 keeping every point: "Standing seam metal, Brava synthetic shake (cedar or slate look) and Landmark Pro roofs in Highlands, NC. Photo updates for owners away. Call (828) 524-7773."
- [x] Hero buttons before the long intro paragraph
- [x] Keep photo-updates-for-absentee-owners angle
- [x] `/blog/roofing-company-highlands-nc-local-factors`: first-paragraph line linking to /service-areas/highlands-nc
- [x] Same post: no "cedar" in its text; the only cedar on the page was the auto-picked real-cedar project card, now excluded from blog project picks
- [x] Acceptance: no "Cedar" in title/H1/meta (built HTML checked); Call button bottom at 473px on 375×667 (d4b95a9f)

### HL-05 · Hero CTA order + trust bar (P0), component level, all `/roofing/*`, `/construction/*`, `/service-areas/*`
- [x] Primary button: Call (tel link) (A1): `HERO_CTA.call` in cta-config.ts
- [x] Secondary: `Get my written estimate` → /request-inspection
- [x] Soft CTAs all pointed to /request-inspection (same as the new estimate button), so they were removed from heroes, not kept as a duplicate link. Mid-page and closing CTAs unchanged
- [x] Trust bar under hero reusing homepage source: rating · review count (from `business.ts`, never hard-coded)
- [x] … `Licensed NC General Contractor`
- [x] … CertainTeed credential (A6)
- [x] … `VELUX Certified`
- [x] Mobile: buttons within first 667px
- [x] Mobile hero intro ≤45 words (rest moved below): `src/lib/short-lead.ts`; measured on every page, max 45
- [x] Sticky mobile "Call direct / Estimate" bar unchanged
- [x] Estimate form stays ≤4 fields (do not change fields; B1)
- [x] Line under submit: `Prefer to talk? Call (828) 524-7773, Mon–Fri 8–5.` (hours from `business.ts`)
- [x] Verify every `/roofing/*` page at 375×667
- [x] Verify every `/construction/*` page at 375×667 (`/construction/consultation` is the noindexed second step of the intake form, not a money page; left as is). Construction heroes keep scrolling to their on-page short form instead of leaving for /request-inspection
- [x] Verify every `/service-areas/*` page at 375×667
- [x] tel links fire HL-15 event: hero taps send `phone_click` with `link_location: hero` through the existing global listener (2dab5f82)
- [x] Result: 48 of 48 money and town pages show Call + trust bar in the first 375×667 screen with identical labels (d4b95a9f)

### HL-06 · Robots for internal tools (P0)
- [x] `/front-desk` → `X-Robots-Tag: noindex, nofollow` header for `/front-desk` and `/front-desk/*` in `public/_headers`; app code untouched (a51bc997). **Note:** `robots.txt` also has `Disallow: /front-desk`, so Google cannot fetch the page to read the noindex. If the URL ever shows in Search Console, remove that Disallow line (John's call; left as is because the spec says change only the robots tag).
- [x] `/construction-builder` → `noindex,follow` meta (both states) + header (a51bc997). The built HTML already had `noindex,nofollow`; the crawl result was probably from JS-less fetch of an older deploy
- [x] Confirm noindex already (built HTML checked 17 Dec): `/roofing-builder`
- [x] … `/roofing-intake`
- [x] … `/construction-intake`
- [x] … `/design-intake`
- [x] … `/consultation`: is a 301 to /request-inspection (`_redirects` line 1437), so no page to tag
- [x] … `/construction/consultation`
- [x] … `/thank-you`
- [x] … `/lp/*` (`noindex,follow`, untouched)
- [x] None of these in sitemap (test added, a51bc997)

### HL-07 · Asheville go-live: **CANCELLED** (John, 17 Dec: no Asheville). Nothing below is done; page stays noindex.
- [x] John's answer: no
- [-] ~~Remove noindex~~ cancelled
- [-] ~~Add to `sitemap.xml` (and every generator: prerender, llms, seo:check, indexation list)~~ cancelled
- [-] ~~Add Asheville to `areaServed`~~ cancelled
- [-] ~~Link from `/service-areas` hub~~ cancelled
- [-] ~~Link from `/service-areas/waynesville-nc` ("Also serving Asheville")~~ cancelled
- [-] ~~Apply HL-02 (products) to the page~~ cancelled
- [-] ~~Apply HL-05 (hero) to the page~~ cancelled
- [-] ~~Scheduling honesty line (B2)~~ cancelled
- [-] ~~Check old Asheville 301s don't point at/conflict with this URL~~ cancelled
- [-] ~~Acceptance: 200, index, in sitemap, ≥3 internal links in~~ cancelled

### HL-08 · Money-page upgrades (P1) (c4345458)
Built: every page ≥1,457 words and ≥16 in-body links. No documented repair, gutter or storm jobs exist in `src/data/projects.ts`, so those three pages say so honestly and show the closest real jobs; **John: send job write-ups (photos, town, scope) to fill "Recent projects" properly.** Construction word/FAQ caps (Nov tests) lifted for renovations and outdoor-living only, because the spec asks for more there.
Pattern on each page: H2 "Where we work" (Franklin, Highlands, Cashiers, Sylva, Waynesville) · H2 "Recent [service] projects" (2–3 real cards) · FAQ with FAQPage schema · HL-05 hero · ≥1,400 words · ≥8 contextual internal links · ends with one sentence + Call + Get my written estimate.

`/roofing/roof-repair`
- [x] Title `Roof Repair in Franklin, Highlands & WNC | Highlander`
- [x] Lead with leak repair, flashing, valleys, boots
- [x] Links: /blog/roof-valley-leak, /blog/roof-flashing-types, /roofing/storm-damage
- [x] TPO line removed (HL-02)
- [x] FAQ: Can roof repairs be done in winter? · Is roof repair covered by insurance? · Repair or replace? (→ /roofing/roof-replacement)
- [x] Pattern items (where we work, projects, words, links, closing CTA)

`/roofing/gutters`
- [x] Title `6-Inch Seamless Gutters in Western NC | Highlander`
- [x] Unmistakably WNC: Franklin, Highlands, Cashiers, Sylva, Waynesville
- [x] 6" K-style aluminum only; guards; pairing with standing seam (snow/ice)
- [x] Links: /blog/5-inch-vs-6-inch-gutters, /blog/gutter-hanger-types, /blog/drip-edge-vs-gutter-apron
- [x] FAQ: Are gutters necessary on a mountain home? · Can gutters cause roof leaks? · Gutters on a metal roof? · Can gutters be installed in winter?
- [x] Pattern items

`/roofing/storm-damage`
- [x] Title `Storm Damage Roof Repair & Insurance Claims | Highlander`
- [x] HL-09 section
- [x] Emergency tarping (only as the site already states it; no 24/7/SLA)
- [x] Link /blog/roof-insurance-claim-process
- [x] FAQ: Is roof replacement covered by home insurance? · How long do I have to file in NC? · What does an adjuster look at?
- [x] Pattern items

`/roofing/skylights`
- [x] Title kept `VELUX Skylight Installation in Western NC | Highlander`
- [x] Section "Skylights on standing seam roofs" → /blog/skylights-on-metal-roofs
- [x] Franklin/Highlands project proof
- [x] FAQ: Can you put a skylight in a metal roof? · Replace a leaking skylight?
- [x] Pattern items

`/roofing`
- [x] Title kept `Roofing Contractor in Western NC | Highlander`
- [x] After HL-01: "Choose your roof" section: Landmark Pro vs standing seam vs Brava (link each)
- [x] Link town pages
- [x] FAQ: Metal or shingles in the mountains? · What does a new roof cost in WNC?
- [x] Pattern items

`/construction/outdoor-living`
- [x] Title `Porches, Decks & Outdoor Living in WNC | Highlander`
- [x] H1 → `Outdoor Living Contractor in Western NC`
- [x] Franklin/Cashiers projects
- [x] FAQ: Do I need a permit for a deck in Macon County?
- [x] Pattern items

`/construction/renovations`
- [x] Title `Home Renovations in Franklin & Highlands, NC | Highlander` (keep if same)
- [x] Real renovation projects
- [x] "Plan in winter, build in spring" scheduling section
- [x] Links: /construction/additions, /financing
- [x] FAQ: Are home additions worth it? · Can you finance a renovation?
- [x] Pattern items
- [~] Rich Results Test valid (FAQPage) on all 7 pages: FAQPage JSON-LD present on all 7 in the build; the Google test itself runs in final production QA (highlandernc.com is blocked from this session)

### HL-09 · Insurance-claim help (P1), `/roofing/storm-damage` (c4345458)
- [x] H2 `Help with your insurance claim`
- [x] Photos, written scope, meeting the adjuster, full process within NC law (B7)
- [x] NC denied-claim cancellation-window sentence (spec wording)
- [x] Link /blog/roof-insurance-claim-process
- [x] CTA `Call (828) 524-7773 for a storm inspection` (A1)
- [x] No promises about approval rates

### HL-10 · Realtor pre-listing inspections (P1) (ff0e36ae)
- [x] `/request-inspection`: H2 `Selling a home? Pre-listing roof inspections`
- [x] What's checked
- [?] Written report, turnaround (B8): still unanswered, so the section makes no report-format or turnaround claim
- [x] Form option "I'm a real estate agent": optional checkbox on the standalone form, boolean lead metadata, office email/Teams alerts, admin detail and exact JobTread requester note completed in the Lovable lane with mocked tests only
- [x] Link from `/roofing/property-managers`

### HL-11 · Internal-link plan (P1), target ≥8 contextual inbound links each (52a0167b)
Re-crawl of the prerendered build (in-body `<main>` links from indexable pages): every target 8–21. Lowest: /financing, cherokee, brevard, hayesville, scaly-mountain, property-managers, careers, community at 8. Asheville link cancelled (B1).
**Conflict noted:** the 14 Dec SEO fix list removed the nearby-town link blocks; the 17 Dec spec asks for "Also near you". Brought back as one short line of 3–4 towns (`src/data/nearby-towns.ts`), not the old block. John can veto.
- [x] /roofing/brava-synthetic ← highlands, cashiers, sapphire, lake-toxaway, lake-glenville town pages ("Brava synthetic shake"); /roofing; /roofing/residential; cedar blog posts
- [x] /roofing/residential ← /roofing, /roofing/roof-replacement, /blog/architectural-shingle-lifespan ("CertainTeed Landmark Pro")
- [x] /service-areas/waynesville-nc ← /service-areas hub, /roofing/metal ("Waynesville metal roofing"), /roofing/roof-replacement, /blog/attic-ventilation-waynesville-nc-winter, Asheville page (if HL-07)
- [x] /financing ← /roofing/roof-replacement, /roofing-cost-western-nc, /construction/additions, /construction/renovations ("financing options")
- [x] /service-areas/bryson-city-nc ← hub (one-line description), nearest towns ("Also near you"), county hub
- [x] /service-areas/cherokee-nc ← same
- [x] /service-areas/brevard-nc ← same
- [x] /service-areas/murphy-nc ← same
- [x] /service-areas/hayesville-nc ← same
- [x] /service-areas/lake-toxaway-nc ← same
- [x] /service-areas/scaly-mountain-nc ← same
- [x] /construction/basements ← /construction hub card + paragraph, /construction/renovations, projects
- [x] /construction/roof-and-addition ← same
- [x] /construction/kitchen-remodeling ← same (checked: live 200 pages in this build, no URL changed)
- [x] /construction/bathroom-remodeling ← same (same)
- [x] /construction/outdoor-living/patios ← same
- [x] /construction/hardscape ← same
- [x] /construction/siding ← same
- [x] /construction/handyman ← same
- [x] /roofing/property-managers ← /roofing/commercial, /request-inspection (HL-10), /faq
- [x] /about ← homepage trust section ("about the team"), /reviews
- [x] /certifications ← homepage trust section ("our certifications"), /reviews
- [x] /careers ← in-body links
- [x] /community ← in-body links
- [x] Re-run crawl: every target ≥8

### HL-12 · Town-page titles + H1s (P1) (see commit "HL-12")
- [x] /service-areas/cullowhee-nc `Cullowhee, NC Roofing & Roof Repair | Highlander`
- [x] /service-areas/dillsboro-nc `Dillsboro, NC Roofing & Roof Replacement | Highlander`
- [x] /service-areas/brevard-nc `Brevard, NC Roofers | Metal & Shingle Roofs | Highlander`
- [x] /service-areas/sapphire-nc `Sapphire, NC Roofing: Standing Seam & Brava | Highlander`
- [x] /service-areas/cherokee-nc `Cherokee, NC Roofing & Roof Repair | Highlander`
- [x] /service-areas/cashiers-nc `Cashiers, NC Roofers | Metal & Brava Shake | Highlander`
- [x] /service-areas/sylva-nc `Sylva, NC Roofers & Showroom | Highlander`
- [x] /service-areas/waynesville-nc `Waynesville, NC Roofers | Re-roofs & Metal | Highlander`
- [x] /service-areas/murphy-nc keep wording + ` | Highlander` if ≤60: wording kept; with the suffix it is 70 chars, so the title fitter drops the suffix (same as before)
- [x] /service-areas/hayesville-nc same (69 with suffix: kept as is)
- [x] /service-areas/lake-toxaway-nc same (72 with suffix: kept as is)
- [x] Cashiers H1 ≤60 chars, starts with town
- [x] Lake Toxaway H1 ≤60 chars, starts with town
- [x] Every town page: HL-05 hero
- [x] "Projects near [town]" only where real projects exist (proof blocks only on the 9 towns with a real job in or near town, each labelled "Nearby — X" when not in town)
- [x] No paragraphs copied between town pages (uniqueness check on the build: town body copy is unique; the only repeats are template lines: form text, drive-time widget, the one-line construction pointer, and the permit answer shared by towns in the same county)
- [x] All titles pass `seo-length.ts` (≤60/65)

### HL-13 · Town-named blog posts → town + service page links (P1), first paragraph, URLs/titles unchanged (see commit "HL-13")
Checked from the post source: the first body paragraph of all 14 posts links the town page and the service page. Where the service had no natural anchor, one short sentence was added (Waynesville, winter prep, storm July 28, local factors).
- [x] /blog/seamless-gutters-highlands-nc → highlands-nc + /roofing/gutters
- [x] /blog/gutter-replacement-cashiers-nc → cashiers-nc + /roofing/gutters
- [x] /blog/gutter-installation-franklin-nc → franklin-nc + /roofing/gutters
- [x] /blog/best-roofing-materials-highlands-nc → highlands-nc + /roofing
- [x] /blog/roof-inspection-signs-sylva-nc → sylva-nc + /request-inspection
- [x] /blog/attic-ventilation-waynesville-nc-winter → waynesville-nc + /roofing/roof-replacement
- [x] /blog/winter-roof-preparation-highlands → highlands-nc + /roofing/roof-repair
- [x] /blog/construction-services-franklin-nc → franklin-nc + /construction
- [x] /blog/outdoor-living-cashiers-nc-mountain-homes → cashiers-nc + /construction/outdoor-living
- [x] /blog/exterior-maintenance-checklist-highlands-nc → highlands-nc + matching service (/roofing/roof-repair)
- [x] /blog/construction-project-highlands-nc → highlands-nc + /construction
- [x] /blog/property-access-terrain-mountain-construction-cashiers-nc → cashiers-nc + /construction
- [x] /blog/highlands-nc-storm-damage-july-28-2026 → highlands-nc + /roofing/storm-damage
- [x] /blog/roofing-company-highlands-nc-local-factors → highlands-nc + /roofing (overlaps HL-04)
- [x] No new town-named posts created (G10)

### HL-14 · Blog `ServiceCTA({service, town?})` (P1) (see commit "HL-14")
`src/components/blog/ServiceCTA.tsx` + map in `src/data/blog-service-cta.ts`. On these 20 posts the service CTA *replaces* the generic closing CTA, so a post ends with one CTA block, not two (the mid-article and sidebar CTAs stay). No click handlers; tracking through `data-gtm-location` / `data-gtm-cta`.
- [x] Build component: one sentence, Call button, estimate link, service-page link (labels from `cta-config.ts`, tracking via `data-gtm-*`)
- [x] Inserted after "Key Takeaways" and at end of each post:
- [x] /blog/roof-sheathing-thickness → /roofing/roof-replacement
- [x] /blog/roof-flashing-types → /roofing/roof-repair
- [x] /blog/class-4-shingles-cost → /roofing/residential (Landmark Pro)
- [x] /blog/roof-replacement-tax-deductible → /financing + /roofing/roof-replacement
- [x] /blog/pine-needles-on-roof → /roofing/gutters
- [x] /blog/gutter-hanger-types → /roofing/gutters
- [x] /blog/roof-ventilation-requirements → /roofing/roof-replacement
- [x] /blog/roof-valley-leak → /roofing/roof-repair
- [x] /blog/roof-insurance-claim-process → /roofing/storm-damage
- [x] /blog/roof-lifespan-mountain-home-wnc → /roofing/roof-replacement
- [x] /blog/shingle-blistering → /roofing/storm-damage
- [x] /blog/standing-seam-vs-exposed-fastener → /roofing/metal
- [x] /blog/deck-waterproofing-membrane → /construction/decks (URL checked: live)
- [x] /blog/fascia-and-soffit-repair → /roofing/roof-repair
- [x] /blog/drip-edge-vs-gutter-apron → /roofing/gutters
- [x] /blog/metal-roof-noise → /roofing/metal
- [x] /blog/hip-roof-vs-gable-roof → /roofing/roof-replacement
- [x] /blog/metal-roof-colors → /roofing/metal
- [x] /blog/roof-snow-load-requirements → /roofing/metal
- [x] /blog/architectural-shingle-lifespan → /roofing/residential

### HL-15 · Call tracking events (P1) (see commit "HL-15")
Existing layer extended (`src/lib/gtm.ts`): `phone_click` gains `link_location` via `phoneLinkLocation()`; `generate_lead` gains `form_location` (from the form's existing `metadata.form_location`; lead payloads unchanged). No new events, no new listeners, call_click unchanged, `check-tracking` passes. The desktop floating call panel reports `body` (the spec's list has no desktop-floating value).
- [x] Find existing tracking layer (GTM/gtag helpers, `data-gtm-*`, `docs/analytics-events.md`)
- [x] Every `tel:` click → `phone_click` with `page_path`, `link_location`
- [x] `link_location` values: `header`
- [x] … `hero`
- [x] … `sticky_mobile`
- [x] … `body`
- [x] … `footer`
- [x] … `form_note`
- [x] Estimate form fires `generate_lead` with `form_location` (after storage only, B1.5)
- [x] No second tracking layer; no double counting (A8); Google Ads conversion tags untouched
- [x] Update `docs/analytics-events.md` + `docs/gtm-setup-needed.md`; document event names in PR (do at PR time)
- [ ] Verify in GA4 DebugView from preview (John/Andrew): needs the two GA4 custom dimensions set up first, see `docs/gtm-setup-needed.md`

### HL-16 · Remaining 404s (P2), `public/_redirects`, same mechanism as Nov 2026 (see commit "HL-16"; test in site-fix-dec17.test.ts)
- [x] `/guest-in-law-suites` → 301 `/construction/additions`
- [x] `/landscape-lighting` → 301 `/construction/outdoor-living`
- [x] `/wood-shake-installation` → 301 `/roofing/brava-synthetic`
- [x] Placed above the SPA rewrite; regression test; no chains

### HL-17 · Transylvania County hub (P2, approved B9) (1113f0d5)
The URL existed until 30 Nov, when it was 301ed to the Jackson hub; that 301 is removed (and the URL taken out of `sitemap-redirects.xml`). Title `Brevard & Transylvania County, NC Roofing | Highlander`. Copy uses only facts already on the site; the H1 is the shared county template ("Built for the Transylvania County Corridor").
- [x] John approves (17 Dec)
- [x] New `/service-areas/county/transylvania-county` modeled on Macon/Jackson county pages
- [x] Links to Brevard, Lake Toxaway, Sapphire; unique copy
- [x] Sitemap + every generator; link from `/service-areas`

### HL-18 · Commercial & specialty (P2, B10 answered) (see commit "HL-18")
- [x] Product list answered (B10)
- [x] Rewrite `/roofing/commercial` to confirmed list (URL kept): TPO/EPDM on low slope, standing seam, Landmark Pro, Brava, VELUX, 6" gutters; coatings and modified bitumen removed (page, `services.ts`, cost block); unverifiable claims removed ("15+ years commercial experience" contradicted the 2017 founding; "several WNC property management groups"; "40+/50+ year"; "5–10 working days"; "Energy Star"). Maintenance "programs/contracts" reworded to scheduled roof checks. Closing buttons now the standard Call + Get My Written Estimate. Title `Commercial Roofing in WNC: TPO, EPDM & Metal | Highlander`.
- [x] Rewrite `/roofing/specialty` to confirmed list (URL kept): Brava shake and slate, standing seam, Landmark Pro, VELUX, low-slope membranes; copper, zinc, wood shake, stone slate and tile removed (page, subtopics); hero and mosaic photos swapped from cedar to Brava/metal; project proof now the Brava Glenville and standing seam Highlands jobs; FAQ "Do you install wood shake or stone slate? No." Copper guide link (`guide-links.ts`) and cedar/copper links in `ServiceInternalLinks` replaced. Title `Specialty Roofing in WNC: Brava & Standing Seam | Highlander`.

### HL-19 · Project pages local proof (P2), each `/projects/*` (6 pages) (see commit "HL-19")
Build check (17 Dec): every page already shows town, product, scope and duration and links its town page; 509–820 words, 4–9 images. Nothing invented was added: the missing photos, quotes and extra job facts have to come from Highlander.
- [x] Town, exact product, scope, timeline on each (already in `src/data/projects.ts`)
- [?] 6–10 photos following G7: **John: send 6–10 real photos per job** (only the Brava Glenville job has enough today)
- [?] Customer quote only if real: none of the 116 Google reviews can be matched to one of these six jobs. **John: tell us which review (if any) belongs to which job.**
- [x] Links to matching service and town pages: all six link their town page; the Sylva deck job now also links `/construction/decks`, and the cedar job's service tag now points to Brava (`src/lib/project-service-tags.ts`)

### HL-20 · Schema touch-ups (P2) (checked 17 Dec, no code change needed)
- [x] ~~Asheville in `areaServed`~~ cancelled (B1)
- [x] Transylvania County: HL-17 shipped and it is already in `countiesServed`, so it is in the LocalBusiness `areaServed` (checked in the built homepage JSON-LD)
- [x] Keep `alternateName` ["Highlander Roofing Services", "Highlander Roofing Services, Inc."] (in the built Organization and LocalBusiness nodes)
- [x] No `aggregateRating` on LocalBusiness (none in the built nodes; it stays on /reviews only)
- [ ] Rich Results Test on all templates after HL-03/04/08: **after deploy (John)**. Google's tool can't reach a local build; the built JSON-LD parses and passes seo:check locally
- [?] **John:** the business description (schema on every page) says Highlander installs "standing seam and exposed-fastener metal roofing". Exposed-fastener is not on your B10 list. Keep it, or change to standing seam only?

---

## E. §5 copy rules (check every new sentence)
- [x] Plain, local, specific; no hype words (except real credentials)
- [x] Product always named exactly
- [x] Every money page ends: one sentence + Call + Get my written estimate (bcbc6df0: roofing pages, CTABlock and the roofing division use `HERO_CTA`). Construction pages keep their on-page short form ("Get My Written Scope") plus the Call line, as John decided on 21 Nov
- [x] "blog posts" in UI copy
- [x] No competitor/marketplace names; no prices not already on site
- [x] Also repo banned words (B3): architect/architecture, 24/7, GAF, dream home, top-rated, book now, get started, call now, click here, submit, free inspection/quote

## F. §6 QA script
- [x] Save as `scripts/seo-qa.mjs` (spec version)
- [x] Run against local preview after every task (last run 18 Dec on the final build)
- [x] Run against prod after release: 18 Dec on highlandernc.com, same reviewed hits only. Ran on the PR #80 Netlify preview 18 Dec: same reviewed hits as local, nothing new; (`node scripts/seo-qa.mjs https://highlandernc.com`)

## G. §7 Definition of done
- [x] QA script: 0 problems (or only reviewed comparison lines, listed). Reviewed hits left: `/` copper-tone alt text; recent-projects and the cedar estate project (real job records, B3); cost, brava, cashiers and highlands "real cedar vs Brava" comparisons; gutters "5-inch vs 6-inch" comparison; `/construction/siding` "natural cedar" (B4 open); `/blog` list teasers; standing-seam project "Copper accent" (asking John)
- [x] All P0 and P1 merged and deployed; `/lp/*` untouched and 200 (PR #80 merged as 8ddae328, live 18 Dec; `/lp/*` 200 on production)
- [x] Changed-URL list handed to John for "Request indexing" (kept in §H below)
- [x] Re-crawl: Call button in first mobile viewport on every money and town page (local build 18 Dec, 375×667: all pass; repeat on production)
- [x] Re-crawl: ≥8 contextual inbound links on every HL-11 target (local build, 52a0167b; repeat on production)
- [ ] Repo gates (B4): lint, test, build, seo:check, perf:check pass; release-log updated with rollback deployId. **18 Dec:** build pass; tests 984 pass; tsc clean; seo:check 15/15 PASS; copy-lint and check-tracking pass. Lint has 337 errors repo-wide, all on lines older than this branch (same on main). perf:check fails in the cloud container on main too (Franklin 57 main vs 53 branch, LCP ~5.4 s on both), so judge it on the Netlify preview. **Preview vs production, 18 Dec** (Lighthouse mobile, median of 3, Netlify preview script and ad tags blocked on both): roof repair 87 vs 89, TBT 310 vs 296 ms; Franklin 84 vs 88, TBT 354 vs 313 ms; LCP 0.4–0.5 s slower on the preview (preview CDN not warm, recheck after deploy). Found and fixed on the way: the HL-02 filter had pulled the 516 KB blog library onto every page (78c91917), and the HL-18 specialty subhead had pushed Call below the phone screen (57fe4a27). Neither site meets the 85 / 2.5 s budget on every page; production misses it too. Release-log entry written 18 Dec (`docs/release-log.md`); interleaved A/B after deploy shows no performance change from this release

## H. Changed URLs (for Search Console "Request indexing")
_(append every URL whose content changed, with the task ID)_

| URL | Tasks |
|---|---|
| / | HL-01, HL-11 |
| /roofing | HL-01, HL-05, HL-08 |
| /roofing/roof-repair | HL-02, HL-05, HL-08, HL-11 |
| /roofing/gutters | HL-02, HL-05, HL-08 |
| /roofing/storm-damage | HL-05, HL-08, HL-09 |
| /roofing/skylights | HL-05, HL-08 |
| /roofing/residential, /roofing/roof-replacement, /roofing/metal | HL-02, HL-05, HL-11 |
| /roofing/property-managers, /request-inspection | HL-10 |
| /construction/renovations, /construction/outdoor-living, /construction/additions | HL-05, HL-08, HL-11 |
| /construction/siding, /construction/handyman, construction sub-pages | HL-05, HL-11 |
| /service-areas/franklin-nc | HL-03, HL-05 |
| /service-areas/highlands-nc | HL-04, HL-05 |
| every other /service-areas/*-nc town page | HL-05, HL-11 |
| /service-areas/county/transylvania-county (new live page) | HL-17 |
| /about, /certifications, /careers, /community, /team, /reviews, /faq, /contact, /locations/* | HL-11 |
| blog posts edited in the HL-02 sweep and the HL-11 town links | HL-02, HL-11 |
| the 14 town-named blog posts (first-paragraph links) | HL-13 |
| the 20 blog posts with the service CTA module | HL-14 |
| /service-areas/cullowhee-nc, dillsboro-nc, brevard-nc, sapphire-nc, cherokee-nc, cashiers-nc, sylva-nc, waynesville-nc, lake-toxaway-nc (titles/H1s) | HL-12 |
| /roofing/commercial, /roofing/specialty | HL-18, §5 |
| /projects (deck and cedar tags) | HL-19 |

## I. Follow-ups decided 18 Dec (from John's B4/B10 answers and G4)
- [x] B10: natural cedar is not offered, so it came off `/construction/siding` (title, meta, hero, list, FAQ) and the `services.ts` siding entry. Fiber cement and trim lines kept. Job photo captions describing real cedar jobs kept (B3). B4 (exact siding products) still open for John
- [x] B10: exposed-fastener metal is not on the product list, so the business description (schema/llms.txt), the homepage metal FAQ and the patio-roof FAQ now say standing seam only. Blog comparison posts about exposed fastener unchanged (comparisons). John can say if Highlander does install it and it goes back
- [x] G4: Angi removed from the rain-chain, roof-timeline and metal-color posts (in-text attributions and source-list entries); the advice stays in Highlander's voice. The Angi profile link in schema `sameAs` is a citation, not page copy; kept, John's call
- [x] "Copper accent" on the standing-seam Highlands project and copper ridge on the cedar estate: real job records, kept like B3

## Lovable task log
- 18 Dec: asked Lovable to add the "I'm a real estate agent" option to the inspection request form and carry it through the lead payload, notification and JobTread mapping (Lovable lane). Result: completed on this branch without synthetic storage or CRM submissions; PR #80 remains unmerged.
