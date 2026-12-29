Before any website work, read docs/HIGHLANDER_BUILD.md (sections B–E are binding), .lovable/memory/index.md, CLAIMS_AUDIT.md and docs/AUDIT_STATUS_2026-10.md.

# Project Architecture Rules

- Keep all form delivery through the shared JobTread mapper and validate its custom-field IDs/options against the live organization before changing mappings; CRM configuration changes can otherwise block every submission.
- Never send synthetic leads to JobTread during verification; use mocked integration tests and read-only live configuration checks to protect the owner's CRM.
- Use each approved uploaded blog filename, without `.html`, as its canonical slug unless the user explicitly supplies a replacement URL; update search outputs and link helpers to prevent publishing a different URL than approved.
- When an upload batch contains identical articles under suffixed and unsuffixed filenames, publish the unsuffixed filename once and redirect its duplicate directly; this preserves the supplied URL family without indexing duplicate content.
- Preserve replaced public blog URLs with direct one-hop redirects to their canonical slug; this protects previously shared links and search signals.
- Treat `src/data/business.ts` as the canonical business identity; generate public identity metadata from it and route Franklin maps by its full postal address while its external profile catches up.
- Derive blog sitemap lastmod from the recorded substantive revision date, falling back to publication; never stamp build time because it misrepresents page changes.
- Bundle generated blog covers through the existing image imports so both Lovable and the external production host serve them; platform-relative asset endpoints are not served by the external host.
- Render CertainTeed credential artwork through the shared Premier badge using the supplied asset without color filters or cropping; keep manufacturer product names distinct from Highlander's contractor credential.
- Match returning JobTread customers only by exact contact phone (+1XXXXXXXXXX), then email; never by name, and keep new customer names plain. Name-only matching merged or suffixed different people.
- Resolve people independently from account matches, allowing only Secondary Phone edits on existing contacts; preserve identity and primary phone to avoid corrupting shared-contact records.
- Missing-address enquiries reuse an account property before a clearly labelled Franklin office fallback; keep the edge fallback aligned with the canonical business identity in regression tests to prevent empty properties.
- Send office lead-alert emails only from `jobtread-sync` through `_shared/leadAlertEmail.ts`, after the sync status is saved and inside try/catch, with one-time `alert_email_*_at` markers; email must never affect JobTread sync or retries.
- Scope public visual overrides through `body[data-site-polish]`, set by `PublicPolishScope` and absent on internal routes; exclude `.consent-strip` so presentation changes cannot alter internal tools or cookie controls.
