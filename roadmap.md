# 29 December light visual polish
- [x] Delay callback to about 25 seconds or exit intent; preserve form and session rules, add timing tests.
- [x] Simplify hero and credentials, sentence-case labels, solid buttons, restrained surfaces/type/motion and section spacing.
- [x] Passed 1,049 tests, full production build (260 routes), 15 SEO checks and home/roofing landing checks at 1440px and 390px.
- [ ] Finish external gallery tab outline polish: handle is gold, but an injected outer lime edge remains; credits exhausted.
- [x] Verified protected routes, metadata, tracking, phone links and callback form unchanged; reverted automatic generated/backend changes. Draft saved without publishing.
- [x] Claude Code (29 Dec): restored the live H1 "Roofing & Construction in Franklin, NC" and its tests; subhead kept visible as one line; 1,049 tests and full build pass. Branch claude/unslop-polish-dec29, PR for Netlify preview, not merged.

# December 22 approved warranty article
- [x] Prepare roofing-warranties-explained once, with an optimized illustrative cover, all 24 supplied destinations and five FAQs.
- [x] Remove unsupported Highlander certifications and separate other manufacturers and comparison-only materials from actual offers.
- [x] Focused tests, changed-file lint, type checking and desktop/tablet/phone article checks pass.
- [x] Pass 1,035 tests, full production build, all manifest routes and 15/15 strict SEO checks; open PR #84.
- [x] Merged with the Dec 22 release, six blocked links opened by hand, wording cleaned up; no Lovable publication.
- [ ] After deployment verify the exact live URL and sitemap; external sites blocking automated access need manual checks.

# Front-desk call outcomes cleanup
- [x] Verify and delete the four named test intake rows; the three linked JobTread jobs were already absent, so no blind CRM deletes were attempted.
- [x] Backfill exactly 12 real booked calls with outcome_at matching created_at; verify no qualifying booked appointment remains without an outcome.
- [x] Save booked appointments as booked outcomes automatically and show each taker's unresolved calls older than one business day as needing a result.
- [x] Pass 1,001 tests, changed-file lint, type checking, production bundle and desktop/phone browser QA without synthetic CRM writes; open PR #82 without merging or publishing.
- [x] Complete full production build, all 253 prerendered routes and all 15 strict SEO checks.
- [ ] Automated PR checks and review/merge; Netlify deployment awaits release approval.

# HL-10 real estate agent inspection requests
- [x] Add an optional agent checkbox only to the standalone inspection form, preserving three required contact fields and the hidden honeypot.
- [x] Carry a boolean through the shared lead payload and metadata to admin, office email, Teams and the exact JobTread requester note.
- [x] Pass 992 website tests, seven backend tests, type checking, production build and desktop/phone browser QA; no synthetic data reached storage or JobTread.
- [x] Add the change to PR #80's branch without merging or publishing it.

# December 17 approved flashing article release
- [x] Prepare one exact approved slug, remove unsupported certification claim, and create an optimized illustrative cover in an isolated release copy.
- [x] Verify supplied links, focused tests, changed-source lint and desktop/mobile rendering.
- [x] Full test suite and complete production build passed; strict SEO gate passed all 15 rules.
- [x] Open PR #79 with only the article release files; main remains untouched and nothing was merged or published.
- [ ] GitHub Release QA and Netlify preview checks finish on PR #79; review and merge remain separate from this preparation task.

# December 15 approved article release
- [x] Merge PR #77 after its supported-runner production and SEO checks passed.
- [x] Prepare four unique owner-approved slugs, covers under 200 KB, all supplied destinations, and regression tests on a separate article branch.
- [x] Pass article release QA, merge PR #78, and verify Netlify serves all four pages with 200 responses, correct covers, canonical URLs, clickable destinations, and unique sitemap entries.
- [x] Resubmit the live 207-page sitemap; Google downloaded it with zero errors or warnings. Inspect all four URLs: Google currently reports each as unknown.
- [ ] Request indexing for each URL in Search Console’s own URL Inspection screen; the connected API cannot perform indexing requests.
- [ ] Separate performance follow-up: the optional simulated-mobile audit exceeds loading budgets, with approximately 952 KB of third-party scripts before interaction. Tracking and shared page behavior were left unchanged in this article-only release.

# December 3 uploaded blog
- [x] Add snow-guards-metal-roof once with the exact uploaded filename slug, a matching optimized cover, FAQs and preserved article links; regenerate sitemap/search files.
- [x] Verify links and image tests: all 906 tests passed initially and five focused tests passed after repository updates; seven external sources opened, three block automated access (403), and their supplied addresses remain intact. Automatic build passed.
- [ ] Confirm the finished article visually and on the public site after publication; the local preview remains blank without a reported page error, and hosting completion is external.

# November 23 uploaded blogs
- [x] Add synthetic-slate-roofing, hillside-deck-foundation and roof-leaks-in-rain once, with exact filename slugs, matching covers and all 53 supplied article-link destinations retained.
- [x] Verify articles, links and search metadata; regenerate sitemap (243 URLs). All 793 tests passed; three desktop/mobile article checks passed. Eight external sources block automated access or timed out; original URLs remain intact.
- [ ] Confirm live articles after the publication request completes; waiting on hosting deployment.

# November 17 uploaded blogs
- [x] Add four new articles with exact filename slugs and matching covers; preserve all supplied link destinations and redirect both identical -2 uploads directly to their existing articles.
- [x] Regenerate sitemap/search files (213 pages), pass all 565 tests, verify all six covers/canonical pages and uploaded links in the preview, and request publication.
- [ ] Confirm live pages after hosting completes publication. Fourteen external source destinations block automated access or timed out; their original URLs are preserved.

# November 16 duplicate blog uploads
- [x] Compare both uploads with existing articles and covers; restore the missing sunroom link and preserve the unsuffixed canonical URLs with direct duplicate-filename redirects.
- [x] Verify all 29 uploaded link destinations, existing covers, canonical URLs and internal pages; 49 focused tests passed and sitemap contains 209 pages; publication requested.
- [ ] Confirm live articles and duplicate redirects after hosting completes publication; both canonical pages still returned 404 at the post-request check.

# BabyLoveGrowth URL corrections
- [x] Replace the three approved suffixed article URLs, preserve all four partner backlinks, redirect old URLs directly, regenerate search files and verify the pages; 551 tests and all three preview page checks passed.
- [ ] Confirm the corrected URLs and live redirects after the November 16 publication request; waiting for hosting completion.

# JobTread form connection audit
- [x] Implement missing-address property reuse/office fallback, distinct-person contacts, secondary phones, Design routing and specified defaults; 418 mocked website checks passed, live field/schema lookups and deployed preflights verified, all three delivery functions deployed without synthetic CRM writes. Occupied Secondary Phone needs office review; new CRM writes were not live-tested.
- [x] Trace active landing, contact, inspection, intake, builder, tool, recovery, receptionist and legacy chatbot save paths; consultation detail rows must not create duplicate CRM jobs.
- [x] Inspect real failures, verify current JobTread custom fields through read-only queries, and confirm the ten-minute retry schedule.
- [x] Deploy corrected lead-source, division and communication mappings; omit deleted fields while preserving contact email and all intake detail in Contact / Job Notes.
- [x] Repair intake/builder fallback delivery, design-town mapping, quiz false success, double-submit guards and duplicate chatbot handoff; 359 website tests plus 43 isolated CRM tests passed, contact failure verified in browser, automatic build passed.
- [x] Requeue 46 genuine leads rejected by the old website option and four unmirrored consultations; exclude duplicate detail rows and test-named entries.
- [ ] Confirm restored real enquiries complete delivery after the scheduled retry worker runs; no synthetic CRM data permitted.

# CertainTeed Premier credential
## October 13 uploaded blog
- [x] Add pergola-vs-covered-patio with the exact uploaded filename slug, a matching optimized image, corrected site-specific guidance, FAQs and related links.
- [x] Regenerate search files and verify the article, canonical URL, loaded image, FAQ/blog schema and mobile width; 42 regression tests and the automatic build passed.
- [x] Request publication of the pergola article and current article collection.
- [ ] Confirm the live article; blocked until hosting completes the scheduled deployment.

## October 12 uploaded blogs
- [x] Add five unique attached articles with exact filename slugs; redirect the repeated drip-edge filename to its unsuffixed canonical article.
- [x] Generate matching images under 100KB, correct factual claims, regenerate search files, and verify all five articles and the duplicate URL in the browser; 91 regression tests passed.
- [x] Request publication with the October 13 release.
- [ ] Verify deployment when hosting makes the new version available.

- [x] Feature the official Premier badge across CertainTeed credential displays, especially the homepage, footer and certifications page; hosted artwork verified, eight preview pages checked, 74 regression tests passed and automatic build passed.

# Uploaded blog publication
- [x] Add all six attached articles with exact filename-based slugs, safe editorial copy, FAQs and related links.
- [x] Generate and optimize a matching image for each article.
- [x] Regenerate search files and verify slugs, images, metadata and tests (43 regression tests passed; all six browser checks passed; automatic build passed).
- [x] Request publication for the previous six articles; deployment verification remains external.

## Additional storm uploads
- [x] Add the three new storm articles with exact filename slugs and matching optimized images.
- [x] Skip repeated chimney and gutter attachments, leaving existing posts unchanged.
- [x] Regenerate search metadata and verify all three articles, matching images and FAQ schema; 334 tests passed and automatic build passed.
- [x] Request publication of the three canonical URLs; publication is scheduled, with deployment verification waiting on hosting completion.- [x] Publish ridge-vent-vs-box-vent article (2026-10-15): cover image, exact slug, FAQs, sitemap/manifest/llms regenerated, 347 tests pass, browser-verified

## Nov 24 upload
- [x] Add skylights-on-metal-roofs with exact slug, cover, all links kept; sitemap 244 URLs.

- 2026-12-04: Posted /blog/outdoor-fireplace-on-deck (cover, links kept, sitemap updated); publish requested.
- 2026-12-08: Added /blog/solar-on-metal-roof with a new cover and all supplied links; kept the three repeated articles at their existing clean slugs and added direct numbered-URL redirects; sitemap updated.
