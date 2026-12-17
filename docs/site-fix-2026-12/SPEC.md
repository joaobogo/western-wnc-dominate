# Highlander (highlandernc.com) — Site Fix Spec for Claude Code + Lovable

**Owner:** John Kasprzak (SEO/site) · **Prepared:** 17 Dec 2026 · **Goal:** more phone calls from organic search and Google Maps; move pages that already have impressions onto page 1.

This file is written to be handed directly to Claude Code (repo access) and Lovable (same project). It contains every on-site change. Anything that is **not** a code/content change on the website (Search Console clicks, Google Business Profile, citations, backlinks, BabyLoveGrowth briefs, decisions for Luke) is in the separate PDF *"Highlander Off-site & Search Console Actions"*.

---

## 0. How to use this file (read first, Claude Code / Lovable)

1. Work task by task in the order of section 4 (P0 → P1 → P2). One task = one commit/PR with the task ID in the message (e.g. `HL-07: fix doubled H1 component`).
2. Before editing, find the route/component for each URL in the repo (`grep -r "<path>" src/` or the router file). Do not assume a CMS; edit where the content actually lives.
3. After each task, run the QA script in section 6 against the preview build and the acceptance checks listed under the task.
4. If a task conflicts with a guardrail in section 1, the guardrail wins: stop and leave a note in the PR.
5. Do not invent facts (years in business, warranties, prices, certifications, review counts). Use only what already exists on the site or in this file. Where copy needs a fact you don't have, leave `[[CONFIRM: …]]` in the copy and list it in the PR.

---

## 1. Guardrails (non-negotiable)

| # | Rule |
|---|---|
| G1 | **Never change, rename, delete or redirect any URL used by Google Ads or Meta ads.** Known ad landing pages: `/lp/roof-replacement`, `/lp/roofing`, `/lp/construction` (they are noindex on purpose — leave them). Treat every other URL as possibly in ads too: **no URL changes anywhere in this spec.** All fixes are in-place edits. |
| G2 | No new subdomains, no second site, no full redesign. Keep the existing design system, components, colors, fonts and tartan/brand. |
| G3 | Roofing content must reflect what Highlander installs: **architectural shingles = CertainTeed Landmark Pro; standing seam metal; Brava synthetic shake (cedar look or slate look); 6" K-style gutters.** Comparisons that mention other products are allowed only when they lead to these (e.g. "Brava vs real cedar", "we don't install 3-tab"). |
| G4 | Never mention Angi, HomeAdvisor or other lead marketplaces. Competitor names never appear on the site. |
| G5 | Keep the existing 301s from the Nov 2026 consolidation. Don't remove `sitemap-redirects.xml` (that's a Search Console step for mid-January, see the other PDF). |
| G6 | Phone number everywhere: **(828) 524-7773** (Franklin). Sylva showroom keeps (828) 476-4000 only on Sylva location content. Address: 40 Depot Street, Franklin, NC 28734. |
| G7 | Roof imagery rules (Luke/Robert): clean lines, visible metal in valleys, standing seam straight and parallel, architectural shingle only, Brava for Highlands/Cashiers, 6" K-style gutters. Don't add stock photos that break these. |
| G8 | Don't touch `/front-desk` behavior (staff form → JobTread + email). Only the robots tag changes (HL-06). |
| G9 | Blog posts are produced by BabyLoveGrowth. In code you may add CTA modules, internal links, schema and fix product accuracy, but don't rewrite whole posts; full rewrites go to BabyLoveGrowth (other PDF). |
| G10 | Never create "[topic]-[town]" page or post variants (e.g. `storm-season-prep-[town]`). That pattern was hit by the Nov 2026 core update and Google refused to index it. |

---

## 2. What the site looks like today (crawl of all 207 sitemap URLs, 17 Dec 2026)

**Healthy already (don't break):** all 207 sitemap URLs return 200; every page has a self-referencing canonical; no sitemap URL is noindex; every page has a meta description (none over 160 chars, no duplicates); no duplicate titles; no title over 65 chars; all 803 images have alt text; every page has an og:image and at least one `tel:` link; LocalBusiness/RoofingContractor schema with three nodes (`#business`, `#franklin-showroom`, `#sylva-showroom`), Service + FAQPage + BreadcrumbList on service and town pages, BlogPosting on posts; mobile has a sticky "Call direct / Estimate" bar and the phone in the header.

**Templates:** 133 blog URLs (incl. `/blog`), 20 service-area URLs, 15 construction, 13 roofing, 6 projects, 3 locations, plus core pages.

**Search Console baseline (last 3 months to 17 Dec 2026):** 550 clicks, 96.2K impressions, CTR 0.6%, average position 17.3. Manual actions: none. Security issues: none. Sitemaps: both read successfully.

**The core problem, from Search Console page data:** the money pages get impressions but sit on page 3:

| Page | Impressions (3 mo) | Clicks | Avg position |
|---|---|---|---|
| /roofing/gutters | 9,582 | 5 | 24.0 |
| /roofing | 4,573 | 8 | 14.8 |
| /roofing/roof-repair | 2,533 | 3 | 29.7 |
| /service-areas/franklin-nc | 2,406 | 19 | 24.8 |
| /roofing/skylights | 1,865 | 1 | 26.2 |
| /service-areas/brevard-nc | 1,721 | 1 | 42.9 |
| /roofing-cost-western-nc | 1,565 | 5 | 16.3 |
| /roofing/metal/cost | 1,532 | 12 | 8.3 |
| /construction/outdoor-living | 1,438 | 3 | 25.9 |
| /service-areas/waynesville-nc | 1,354 | 5 | 14.7 |
| /roofing/storm-damage | 1,153 | 0 | 24.5 |
| /roofing/commercial | 892 | 0 | 35.0 |
| /service-areas/sylva-nc | 828 | 6 | 12.2 |
| /roofing/specialty | 713 | 3 | 30.3 |
| /service-areas/hayesville-nc | 586 | 1 | 21.9 |
| /service-areas/murphy-nc | 544 | 2 | 14.3 |
| /construction/renovations | 543 | 1 | 41.5 |

Franklin page detail (home market): "roof installation franklin" pos 47.6, "roofing repair franklin" 46.1, "roofing company franklin" 49.6, "roof repair franklin" 55.3, "roofers franklin" 49.7. A local competitor ranks 3–9 for these with a homepage titled "Roofers in Franklin, NC". This is the single biggest local gap.

Gutters detail: about 65% of /roofing/gutters impressions are for non-WNC towns (Willis Landing, Calabash, Midland, Shallotte, Wilson…) inherited from old statewide gutter URLs that now redirect there. The WNC share is real but smaller; the page needs to be clearly WNC and 6" K-style.

---

## 3. Task index

| ID | Priority | Task | Pages | Impact on calls | Effort |
|---|---|---|---|---|---|
| HL-01 | P0 | Fix doubled H1 text (animated heading duplicates text) | /team, /about, /certifications, /community, /roofing, /blog | Med | S |
| HL-02 | P0 | Product-accuracy sweep (site-wide widget + pages) | ~20 core pages + related-posts widget | High (trust) | M |
| HL-03 | P0 | Franklin hub upgrade | /service-areas/franklin-nc, / | High | M |
| HL-04 | P0 | Highlands page title/H1/meta + hero CTA | /service-areas/highlands-nc | High | S |
| HL-05 | P0 | Service-page hero CTA order + trust bar | all /roofing/*, /construction/*, town pages | High | M |
| HL-06 | P0 | Robots fixes for internal tools | /front-desk, /construction-builder | Low | XS |
| HL-07 | P0 | Asheville page go-live (after John confirms) | /service-areas/asheville-nc | Med | S |
| HL-08 | P1 | Money-page upgrades (page-3 pages) | /roofing/roof-repair, /roofing/gutters, /roofing/storm-damage, /roofing/skylights, /roofing, /construction/outdoor-living, /construction/renovations | High | L |
| HL-09 | P1 | Insurance-claim help section | /roofing/storm-damage | High | S |
| HL-10 | P1 | Realtor pre-listing inspection section | /request-inspection | Med | S |
| HL-11 | P1 | Internal-link plan (weak pages) | site-wide | Med | M |
| HL-12 | P1 | Town-page titles + H1 consistency | 12 town pages | Med | S |
| HL-13 | P1 | Town-named blog posts → feed town pages | 14 posts | Med | S |
| HL-14 | P1 | Blog CTA module on high-impression posts | top 20 posts | Med | M |
| HL-15 | P1 | Call tracking events | site-wide | High (measurement) | S |
| HL-16 | P2 | Remaining 404 redirects | 3 old URLs | Low | XS |
| HL-17 | P2 | Transylvania County hub | new /service-areas/county/transylvania-county | Low | S |
| HL-18 | P2 | Commercial & specialty pages (gated) | /roofing/commercial, /roofing/specialty | Med | M |
| HL-19 | P2 | Project pages: more local proof | /projects/* | Med | M |
| HL-20 | P2 | Schema touch-ups | site-wide | Low | S |

Effort: XS < 1h, S ≈ half day, M ≈ 1 day, L ≈ 2–3 days.

---

## 4. Tasks

### HL-01 · Fix doubled H1 text — P0
**Why:** the animated hero heading renders its text twice in the DOM, so Google reads e.g. "Roofing Contractor for Western NC Weather.Roofing Contractor forWestern NC Weather." Found on: `/team`, `/about`, `/certifications`, `/community`, `/roofing`, `/blog`.
**Do:** find the hero/heading component that splits text for animation (line/word spans). Keep exactly one readable copy of the text inside the `<h1>`; mark any decorative/animated duplicate `aria-hidden="true"` and move it outside the `<h1>`, or render the animation over the single copy.
**Acceptance:** on each of the 6 URLs, `document.querySelector('h1').textContent` contains the heading once; visually unchanged; no other page regresses (QA script check `h1-doubled`).

### HL-02 · Product-accuracy sweep — P0
**Why:** guardrail G3. The crawl found off-list products on 144 pages, mostly through one site-wide "Worth reading" related-posts widget that features copper posts, plus a handful of core pages.
**Do, in this order:**

1. **Related-posts / "Worth reading" widget:** exclude these posts from the widget pool (keep the URLs live): `/blog/copper-gutters-patina`, `/blog/copper-roof-benefits`, `/blog/copper-chimney-flashing`, `/blog/copper-roof-maintenance`, `/blog/copper-roof-lifespan`, `/blog/copper-roof-cost`, `/blog/copper-gutters-cost`, `/blog/cedar-shake-roofing`, `/blog/cedar-shake-maintenance`, `/blog/class-4-shingles-cost`. Prefer posts that link to installed products (Landmark Pro, standing seam, Brava, 6" gutters).
2. **Core pages — edit copy in place:**

| Page | Found | Change to |
|---|---|---|
| /roofing/gutters | "Seamless aluminum and copper gutter systems…", "seamless 5-inch and 6-inch aluminum gutters and copper gutters" | "Seamless 6-inch K-style aluminum gutters, guards and downspouts sized for Western NC rain." Remove 5-inch and copper as offers. |
| /service-areas/franklin-nc | "CertainTeed Presidential or Grand Manor" | CertainTeed Landmark Pro (architectural). Keep "We don't install 3-tab." |
| /roofing/roof-repair | "TPO and membrane work on low-slope…" | Remove the TPO/membrane line (see HL-18 gate). |
| /roofing/storm-damage | mentions GAF | Replace with CertainTeed Landmark Pro / manufacturer-neutral wording. |
| /roofing/residential | "cedar shake roof" | "Brava synthetic shake (cedar look)". |
| /roofing/brava-synthetic | "real cedar", "slate roof" | Keep only as comparisons ("looks like cedar/slate without…"). No offer to install real cedar/slate. |
| /service-areas/highlands-nc, /service-areas/cashiers-nc | "real cedar", "copper" | Brava synthetic shake; standing seam; remove copper offers. |
| /roofing-cost-western-nc | "real cedar", "TPO" | Keep cost comparisons only if framed as "what we install instead"; remove TPO pricing as an offer. |
| /certifications | "aluminum and copper gutters" machinery line | "seamless 6-inch gutter machinery for on-site fabrication". |
| /construction/siding | "natural cedar", "copper" | Only keep siding products Highlander actually installs: `[[CONFIRM: siding products]]`. |
| /projects/cedar-shake-estate-highlands | project is real cedar | **Gate:** ask John whether this project was real cedar or Brava. If real cedar, keep the page but add a closing line pointing to Brava for new work; don't change the URL. |
| / , /roofing, /services, /service-areas, county pages, /projects/standing-seam-metal-dark-bronze-highlands, /recent-projects, /faq | "copper" (mostly via widget), "tpo/epdm" on /faq | After step 1 re-crawl; edit any remaining copper/TPO/EPDM offer lines. FAQ: rewrite TPO/EPDM answers to "we install standing seam metal on low-slope sections where the pitch allows; flat-roof membranes: `[[CONFIRM]]`". |

3. **Blog posts on off-list products** (URLs stay): add a short top note component, e.g. "Highlander installs 6-inch K-style aluminum gutters — here's how they compare" (copper gutter posts), "Highlander installs Brava synthetic shake — the cedar look without the upkeep" (cedar posts). Full rewrites → BabyLoveGrowth (other PDF).
**Acceptance:** QA script `banned-terms` returns only allowed comparison contexts on core pages; widget shows no copper/cedar/class-4 posts.

### HL-03 · Franklin hub upgrade — P0
**Why:** Franklin is the home market. Search Console shows `/service-areas/franklin-nc` at positions 45–60 for "roof repair franklin", "roofing company franklin", "roof installation franklin", "roofers franklin" (2,406 impressions, 19 clicks). The homepage ranks 4–10 for brand + "roofing in franklin". A local rival ranks 3–9 with thin pages; Highlander can win with real local proof.
**Do on `/service-areas/franklin-nc`:**

- Title: `Franklin, NC Roofers | Repair & Replacement | Highlander` (55 chars).
- Meta: `Roof repair, replacement and standing seam metal in Franklin and Macon County. CertainTeed Landmark Pro, 6" gutters, written estimates. Call (828) 524-7773.`
- H1: `Roofers in Franklin, NC` + subhead `Roof repair, replacement and metal roofing across Macon County`.
- Hero: primary button `Call (828) 524-7773`, secondary `Get my written estimate` (HL-05 pattern), trust bar.
- Add H2 sections (each 120–200 words, real, no filler): `Roof repair in Franklin` (link /roofing/roof-repair), `Roof replacement in Franklin` (link /roofing/roof-replacement), `Standing seam metal roofs in Franklin` (link /roofing/metal), `6-inch seamless gutters in Franklin` (link /roofing/gutters), `Visit our Franklin showroom` (40 Depot Street, hours from schema, link /locations/franklin-nc), `Franklin projects` (cards from /projects with Franklin/Macon jobs; `/projects/living-room-addition-franklin`), `Franklin neighborhoods we serve` (Otto, Cartoogechaye, Cowee, Iotla, Holly Springs community — only names that are true for the business; `[[CONFIRM]]` if unsure).
- Reviews: show 3 real Google reviews from Franklin/Macon customers (from the existing reviews component/data; don't fabricate).
- FAQ (keep FAQPage schema): "How much does a roof replacement cost in Franklin, NC?" (link /roofing-cost-western-nc), "Do you need a permit for a new roof in Macon County?", "How fast can you repair a leak in Franklin?" — answers must use existing site facts.
- Embed map of the Franklin showroom (lazy-loaded).
**On `/` (homepage):** shorten H1 (currently 98 chars) to `Roofing & Construction in Franklin, NC` and move "Built for Western North Carolina Mountain Homes." into the subhead. In the service-area block, link anchor `roofers in Franklin, NC` → `/service-areas/franklin-nc` and `Highlands roofers` → `/service-areas/highlands-nc`.
**On `/locations/franklin-nc`:** keep it about the visit (address, hours, directions, "see materials in person"); add one line linking `Franklin roof repair & replacement` → `/service-areas/franklin-nc`. Service-area page links back to it. No URL changes.
**Acceptance:** title/H1 as above; ≥6 contextual links from the Franklin page to money pages; page ≥1,400 words of real content; QA passes.

### HL-04 · Highlands page — P0
**Why:** a blog post ranked #10 for "highlands roofing" instead of the town page; title/H1 say "Cedar" (G3). Search Console: "roofer highlands" 108 impressions pos 18.5, "metal roof highlands" 85 pos 18.6.
**Do on `/service-areas/highlands-nc`:**

- Title: `Highlands, NC Roofers | Standing Seam & Brava | Highlander` (58).
- H1: `Highlands, NC Roofers for the Plateau` + subhead `Standing seam metal and Brava synthetic shake built for 4,118 ft`.
- Meta: `Roofing in Highlands, NC: standing seam metal, Brava synthetic shake (cedar or slate look) and CertainTeed Landmark Pro. Photo updates for owners who are away. Call (828) 524-7773.`
- Hero: buttons **before** the long intro paragraph (on mobile the first screen currently shows only the heading and a paragraph — no button).
- Keep the photo-updates-for-absentee-owners angle; it's a real differentiator.
**On `/blog/roofing-company-highlands-nc-local-factors`:** add in the first paragraph: `If you're comparing roofers, see our [Highlands, NC roofing](/service-areas/highlands-nc) page.` Replace "cedar" with "Brava synthetic shake (cedar look)".
**Acceptance:** no "Cedar" in title/H1/meta; CTA visible in first mobile viewport (375×667).

### HL-05 · Hero CTA order + trust bar on service and town pages — P0 (CRO)
**Why:** 92% of visits are mobile (Similarweb); every ad and page goal is a phone call. Homepage hero is good (Call button first, then estimate, then "4.8★ Google · 179 reviews · Licensed NC GC", VELUX/CertainTeed badges). Service pages lead with soft CTAs ("See what my roof needs", "See what my gutters need") and town pages (Highlands, Cashiers) show no button in the first mobile screen.
**Do (component-level, applies to all `/roofing/*`, `/construction/*`, `/service-areas/*` templates):**

1. Hero buttons order: primary `Call (828) 524-7773` (tel link), secondary `Get my written estimate` → `/request-inspection`. Keep the existing "See what my roof needs" as a tertiary text link if it goes to a useful anchor.
2. Under the hero, reuse the homepage trust bar: `4.8★ Google · 179 reviews` (pull from the same data source the homepage uses; never hard-code a new number), `Licensed NC General Contractor`, `CertainTeed ShingleMaster Premier`, `VELUX Certified`.
3. Mobile: buttons must be inside the first 667px; shorten hero intro paragraphs on mobile to ≤45 words (move the rest below).
4. Keep the sticky mobile "Call direct / Estimate" bar exactly as is.
5. Estimate form: keep ≤4 fields (it already is). Add one line under the submit button: `Prefer to talk? Call (828) 524-7773, Mon–Fri 8–5.` (hours from schema).
**Acceptance:** on 375×667 viewport, every money page and town page shows a Call button without scrolling; trust bar present; tel links fire HL-15 event.

### HL-06 · Robots fixes for internal tools — P0

- `/front-desk` currently returns `index` with canonical `/`. Set `<meta name="robots" content="noindex, nofollow">` (staff-only form). Don't change anything else on the page.
- `/construction-builder` (120 words, form tool, indexable, not in sitemap): set `noindex, follow`.
- Confirm these already carry noindex and leave them: `/roofing-builder`, `/roofing-intake`, `/construction-intake`, `/design-intake`, `/consultation`, `/construction/consultation`, `/thank-you`, `/lp/*`.
**Acceptance:** QA script shows noindex on these and no sitemap entry for them.

### HL-07 · Asheville page go-live — P0 (after John says yes)
**Why:** `/service-areas/asheville-nc` already exists (1,276 words, "Roofing Contractor in Asheville, NC") but is noindex and not in the sitemap. Search Console still shows Asheville demand ("metal roofing asheville nc" 48 impressions pos 13.4; "storm damage roof repair asheville" ranked pos 10 in Semrush). Asheville is a named market.
**Do:** remove noindex; add to `sitemap.xml`; add Asheville to LocalBusiness `areaServed` (all three nodes or `#business`); link it from `/service-areas` (hub list) and from `/service-areas/waynesville-nc` ("Also serving Asheville"). Apply HL-02/HL-05 to it (products, hero CTA). Add drive-time/scheduling honesty line: `[[CONFIRM: how Highlander schedules Asheville jobs]]`.
**Acceptance:** 200, index, in sitemap, ≥3 internal links in.

### HL-08 · Money-page upgrades (page-3 pages) — P1
**Why:** table in section 2. Each of these pages has impressions but ranks 24–42. Common fixes: localize, answer the questions people actually search (AnswerThePublic + Search Console), add proof, link from the right places.
**Pattern for every page below:**

- H2 "Where we work" with links to the 5 strongest town pages (Franklin, Highlands, Cashiers, Sylva, Waynesville).
- H2 "Recent [service] projects" with 2–3 project cards from `/projects` (real only).
- FAQ block (FAQPage schema) built from the questions listed per page.
- HL-05 hero + trust bar.

| Page | Title (new) | Add / change | FAQ questions to answer |
|---|---|---|---|
| /roofing/roof-repair (pos 29.7) | `Roof Repair in Franklin, Highlands & WNC \| Highlander` | Lead with leak repair, flashing, valleys, boots; link /blog/roof-valley-leak, /blog/roof-flashing-types, /roofing/storm-damage; remove TPO line (HL-02) | Can roof repairs be done in winter? Is roof repair covered by insurance? Repair or replace? (link /roofing/roof-replacement) |
| /roofing/gutters (pos 24, 9.6K impr) | `6-Inch Seamless Gutters in Western NC \| Highlander` | Make it unmistakably WNC: Franklin, Highlands, Cashiers, Sylva, Waynesville; 6" K-style aluminum only; guards; pairing with standing seam (snow/ice); link /blog/5-inch-vs-6-inch-gutters, /blog/gutter-hanger-types, /blog/drip-edge-vs-gutter-apron | Are gutters necessary on a mountain home? Can gutters cause roof leaks? Gutters on a metal roof? Can gutters be installed in winter? |
| /roofing/storm-damage (pos 24.5) | `Storm Damage Roof Repair & Insurance Claims \| Highlander` | Add HL-09 section; emergency tarping; link /blog/roof-insurance-claim-process | Is roof replacement covered by home insurance? How long do I have to file in NC? What does an adjuster look at? |
| /roofing/skylights (pos 26.2) | keep `VELUX Skylight Installation in Western NC \| Highlander` | Add "Skylights on standing seam roofs" (link /blog/skylights-on-metal-roofs), Franklin/Highlands project proof | Can you put a skylight in a metal roof? Replace a leaking skylight? |
| /roofing (pos 14.8, 4.6K impr) | keep `Roofing Contractor in Western NC \| Highlander` | After HL-01, add short "Choose your roof" section: Landmark Pro vs standing seam vs Brava (link each); link town pages | Metal or shingles in the mountains? What does a new roof cost in WNC? |
| /construction/outdoor-living (pos 25.9) | `Porches, Decks & Outdoor Living in WNC \| Highlander` | Shorten H1 (87 chars) to `Outdoor Living Contractor in Western NC`; Franklin/Cashiers projects | Do I need a permit for a deck in Macon County? |
| /construction/renovations (pos 41.5) | `Home Renovations in Franklin & Highlands, NC \| Highlander` (keep if same) | Add real renovation projects; "plan in winter, build in spring" scheduling section; link /construction/additions, /financing | Are home additions worth it? Can you finance a renovation? |

**Acceptance:** each page ≥1,400 words of real content, ≥8 contextual internal links, FAQPage schema valid, HL-05 applied.

### HL-09 · Insurance-claim help section — P1
**Why:** the two strongest Franklin competitors lead with claim help; Highlander's `/blog/roof-insurance-claim-process` has 781 impressions at pos 24.1 and no money page carries this.
**Do on `/roofing/storm-damage`:** H2 `Help with your insurance claim` covering only what Highlander actually does `[[CONFIRM: photos, written scope, meeting the adjuster]]`, plus: "In North Carolina, if your insurer denies a claim you get extra time to cancel a residential roof contract, and the roofer can't start work or take payment until that window closes." Link to the blog post. CTA: `Call (828) 524-7773 for a storm inspection`.
**Acceptance:** section present, link present, no promises about approval rates.

### HL-10 · Realtor pre-listing inspections — P1
**Why:** a competitor sells pre-sale roof assessments to real estate agents; fits the B2B idea (agents, HOAs).
**Do on `/request-inspection`:** H2 `Selling a home? Pre-listing roof inspections` (what's checked, written report `[[CONFIRM]]`, turnaround `[[CONFIRM]]`), form option "I'm a real estate agent". Link from `/roofing/property-managers`.

### HL-11 · Internal-link plan — P1
Contextual (in-body) inbound links counted in the crawl; navigation not counted.

| Target | Inbound now | Add links from (anchor text) |
|---|---|---|
| /roofing/brava-synthetic | 11 | /service-areas/highlands-nc, /cashiers-nc, /sapphire-nc, /lake-toxaway-nc, /lake-glenville-nc ("Brava synthetic shake"); /roofing ; /roofing/residential; all cedar-shake blog posts (HL-02 note) |
| /roofing/residential | 16 | /roofing, /roofing/roof-replacement, /blog/architectural-shingle-lifespan ("CertainTeed Landmark Pro") |
| /service-areas/waynesville-nc | 12 | /service-areas hub, /roofing/metal ("Waynesville metal roofing"), /roofing/roof-replacement, /blog/attic-ventilation-waynesville-nc-winter, the Asheville page (HL-07) |
| /financing | 5 | /roofing/roof-replacement, /roofing-cost-western-nc, /construction/additions, /construction/renovations ("financing options") |
| /service-areas/bryson-city-nc (4), /cherokee-nc (4), /brevard-nc (3), /murphy-nc (6), /hayesville-nc (5), /lake-toxaway-nc (6), /scaly-mountain-nc (5) | ≤6 | /service-areas hub (with one-line descriptions), nearest-town cross links ("Also near you"), county hubs |
| /construction/basements (3), /roof-and-addition (2), /kitchen-remodeling (4), /bathroom-remodeling (5), /outdoor-living/patios (3), /hardscape (5), /siding (6), /handyman (6) | ≤6 | /construction hub with cards + one paragraph each; /construction/renovations; relevant projects |
| /roofing/property-managers (3) | 3 | /roofing/commercial, /request-inspection (HL-10), /faq |
| /about (2), /certifications (1), /careers (1), /community (2) | ≤2 | in-body links from the homepage trust section ("our certifications", "about the team") and from /reviews |

**Acceptance:** each target has ≥8 contextual inbound links (re-run crawl).

### HL-12 · Town-page titles and H1s — P1
| Page | Title (new) |
|---|---|
| /service-areas/cullowhee-nc | `Cullowhee, NC Roofing & Roof Repair \| Highlander` |
| /service-areas/dillsboro-nc | `Dillsboro, NC Roofing & Roof Replacement \| Highlander` |
| /service-areas/brevard-nc (pos 42.9, 1.7K impr) | `Brevard, NC Roofers \| Metal & Shingle Roofs \| Highlander` |
| /service-areas/sapphire-nc | `Sapphire, NC Roofing: Standing Seam & Brava \| Highlander` |
| /service-areas/cherokee-nc | `Cherokee, NC Roofing & Roof Repair \| Highlander` |
| /service-areas/cashiers-nc | `Cashiers, NC Roofers \| Metal & Brava Shake \| Highlander` |
| /service-areas/sylva-nc | `Sylva, NC Roofers & Showroom \| Highlander` |
| /service-areas/waynesville-nc | `Waynesville, NC Roofers \| Re-roofs & Metal \| Highlander` |
| /service-areas/murphy-nc, /hayesville-nc, /lake-toxaway-nc | keep wording, add ` \| Highlander` where ≤60 chars |
H1s: shorten Cashiers (73) and Lake Toxaway (72) to ≤60 chars, starting with the town name. Every town page: HL-05 hero; a "Projects near [town]" block only if real projects exist; never copy paragraphs between town pages (each must stay unique).

### HL-13 · Town-named blog posts → feed the town pages — P1
14 live posts carry town names (e.g. `/blog/seamless-gutters-highlands-nc`, `/blog/gutter-replacement-cashiers-nc`, `/blog/gutter-installation-franklin-nc`, `/blog/best-roofing-materials-highlands-nc`, `/blog/roof-inspection-signs-sylva-nc`, `/blog/attic-ventilation-waynesville-nc-winter`, `/blog/winter-roof-preparation-highlands`, `/blog/construction-services-franklin-nc`, `/blog/outdoor-living-cashiers-nc-mountain-homes`, `/blog/exterior-maintenance-checklist-highlands-nc`, `/blog/construction-project-highlands-nc`, `/blog/property-access-terrain-mountain-construction-cashiers-nc`, `/blog/highlands-nc-storm-damage-july-28-2026`, `/blog/roofing-company-highlands-nc-local-factors`).
**Do:** in each, add a first-paragraph contextual link to the matching town page and one to the matching service page. Don't change URLs or titles. Don't create more of these (G10).

### HL-14 · Blog CTA module on high-impression posts — P1
Build one reusable component `ServiceCTA({service, town?})`: one sentence, Call button, estimate link, link to the service page. Insert after the "Key Takeaways" block and at the end of these posts (Search Console, last 3 months):

| Post | Impr. | Pos | CTA → |
|---|---|---|---|
| /blog/roof-sheathing-thickness | 3,742 | 6.3 | /roofing/roof-replacement |
| /blog/roof-flashing-types | 2,192 | 8.4 | /roofing/roof-repair |
| /blog/class-4-shingles-cost | 1,717 | 11.7 | /roofing/residential (Landmark Pro) — see HL-02 note |
| /blog/roof-replacement-tax-deductible | 1,482 | 8.6 | /financing + /roofing/roof-replacement |
| /blog/pine-needles-on-roof | 1,462 | 6.3 | /roofing/gutters |
| /blog/gutter-hanger-types | 1,342 | 9.1 | /roofing/gutters |
| /blog/roof-ventilation-requirements | 1,204 | 18.4 | /roofing/roof-replacement |
| /blog/roof-valley-leak | 810 | 9.0 | /roofing/roof-repair |
| /blog/roof-insurance-claim-process | 781 | 24.1 | /roofing/storm-damage |
| /blog/roof-lifespan-mountain-home-wnc | 764 | 11.7 | /roofing/roof-replacement |
| /blog/shingle-blistering | 746 | 12.7 | /roofing/storm-damage |
| /blog/standing-seam-vs-exposed-fastener | 698 | 43.7 | /roofing/metal |
| /blog/deck-waterproofing-membrane | 674 | 29.4 | /construction/decks |
| /blog/fascia-and-soffit-repair | 644 | 11.3 | /roofing/roof-repair |
| /blog/drip-edge-vs-gutter-apron | 604 | 13.9 | /roofing/gutters |
| /blog/metal-roof-noise | 562 | 15.0 | /roofing/metal |
| /blog/hip-roof-vs-gable-roof | 551 | 12.8 | /roofing/roof-replacement |
| /blog/metal-roof-colors | 516 | 11.9 | /roofing/metal |
| /blog/roof-snow-load-requirements | 507 | 10.0 | /roofing/metal |
| /blog/architectural-shingle-lifespan | (top traffic page) | #1 | /roofing/residential |

### HL-15 · Call tracking events — P1 (measurement)
**Why:** calls are the only KPI; the deck must separate front-desk calls from ad calls.
**Do:** ensure every `tel:` click fires a GA4 event `phone_click` with params `page_path`, `link_location` (`header`, `hero`, `sticky_mobile`, `body`, `footer`, `form_note`). Ensure the estimate form fires `generate_lead` with `form_location`. If a tracking layer already exists (GTM, gtag), extend it; don't add a second one. Don't touch Google Ads conversion tags.
**Acceptance:** events visible in GA4 DebugView from preview; document the event names in the PR.

### HL-16 · Remaining 404s — P2
Still 404 (old URLs Google keeps crawling): `/guest-in-law-suites` → 301 to `/construction/additions`; `/landscape-lighting` → 301 to `/construction/outdoor-living`; `/wood-shake-installation` → 301 to `/roofing/brava-synthetic`. Add to the existing redirect map (same mechanism as the Nov 2026 301s).

### HL-17 · Transylvania County hub — P2
New page `/service-areas/county/transylvania-county` modeled on the Macon/Jackson county pages: links to Brevard, Lake Toxaway, Sapphire; unique copy; add to sitemap and `/service-areas`. Only if John approves (new URL; not an ad URL).

### HL-18 · Commercial & specialty pages — P2 (gated)
`/roofing/commercial` (pos 35, 892 impr) sells TPO/EPDM/flat roofs; `/roofing/specialty` mentions copper, natural cedar, slate, flat. **Do nothing until Luke confirms** what Highlander installs on commercial and specialty jobs (question is in the off-site PDF). Then rewrite to the confirmed list, keeping URLs.

### HL-19 · Project pages: more local proof — P2
Project pages are short (412–709 words). For each: add town, material (exact product), scope, timeline, 6–10 photos following G7, a short customer quote only if real, and links to the matching service and town pages. These are the best proof for Maps and town pages.

### HL-20 · Schema touch-ups — P2

- Add Asheville to `areaServed` (HL-07) and Transylvania County if HL-17 ships.
- Keep `alternateName` ["Highlander Roofing Services", "Highlander Roofing Services, Inc."] (citations use that name).
- Don't add `aggregateRating` to LocalBusiness (self-serving reviews aren't shown and can be ignored by Google).
- Validate all templates in Rich Results Test after HL-03/04/08.

---

## 5. Copy rules for anything written during these tasks

- Plain, local, specific; no hype words ("premier", "best-in-class", "unmatched") unless it's a real credential (e.g. CertainTeed ShingleMaster Premier).
- Always name the product: "CertainTeed Landmark Pro", "standing seam metal", "Brava synthetic shake (cedar or slate look)", "6-inch K-style gutters".
- Every money page ends with: one sentence + Call (828) 524-7773 + Get my written estimate.
- Call articles "blog posts" in UI copy.
- No competitor names, no marketplace names, no prices that aren't already on the site.

---

## 6. QA script (run after every task)

Save as `scripts/seo-qa.mjs`, run `node scripts/seo-qa.mjs https://<preview-or-prod-host>`.

```js
// Node 18+. Crawls sitemap.xml and checks the rules in this spec.
const base = process.argv[2] || 'https://highlandernc.com';
const banned = /\b(copper|real cedar|natural cedar|tpo|epdm|gaf|owens corning|presidential|grand manor|5-inch gutters?|angi|homeadvisor)\b/i;
const mustNoindex = ['/front-desk','/construction-builder','/roofing-builder','/roofing-intake','/construction-intake','/design-intake','/consultation','/thank-you','/lp/roof-replacement','/lp/roofing','/lp/construction'];
const get = async (p, opts={}) => fetch(base + p, { redirect: 'manual', ...opts });
const sm = await (await get('/sitemap.xml')).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const problems = [];
for (const u of urls) {
  const r = await get(u);
  if (r.status !== 200) { problems.push([u, 'status ' + r.status]); continue; }
  const h = await r.text();
  const title = (h.match(/<title>([^<]*)<\/title>/i) || [,''])[1];
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/i) || [,''])[1];
  const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,''));
  if (h1s.length !== 1) problems.push([u, 'h1 count ' + h1s.length]);
  h1s.forEach(t => { const half = t.slice(0, t.length/2); if (t.length > 20 && t === half + half) problems.push([u, 'h1-doubled']); });
  if (title.length > 65) problems.push([u, 'title > 65']);
  if (/noindex/.test(robots)) problems.push([u, 'noindex in sitemap']);
  if (!/href="tel:/.test(h)) problems.push([u, 'no tel link']);
  const text = h.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ');
  if (!u.startsWith('/blog/') && banned.test(text)) problems.push([u, 'banned term: ' + text.match(banned)[0]]);
}
for (const u of mustNoindex) {
  const r = await get(u); if (r.status !== 200) continue;
  const h = await r.text();
  if (!/<meta name="robots" content="[^"]*noindex/i.test(h)) problems.push([u, 'should be noindex']);
  if (sm.includes(base + u + '<') || sm.includes('highlandernc.com' + u + '<')) problems.push([u, 'noindex page in sitemap']);
}
for (const u of ['/lp/roof-replacement','/lp/roofing','/lp/construction']) {
  const r = await get(u); if (r.status !== 200) problems.push([u, 'AD URL CHANGED: ' + r.status]);
}
console.table(problems);
process.exit(problems.length ? 1 : 0);
```
Notes: the banned-term check skips blog posts (they're handled by HL-02 step 3 and BabyLoveGrowth); comparison sentences on core pages that legitimately mention another product will be flagged — review those by hand and keep them only if they steer to an installed product.

---

## 7. Definition of done (whole spec)

- QA script returns 0 problems (or only reviewed, allowed comparison lines).
- All P0 and P1 tasks merged and deployed; ad URLs `/lp/*` untouched and 200.
- John has the list of every changed URL (for "Request indexing" in Search Console — off-site PDF, step S2).
- Re-crawl shows: every money page and town page has a Call button in the first mobile viewport; ≥8 contextual inbound links on the targets in HL-11.
