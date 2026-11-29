# Focsera SEO implementation

## Implemented and deployed

- Primary public URL is https://www.focsera.in. Vercel configuration redirects the apex domain to www and removes trailing slashes and .html extensions.
- The 14 core routes have unique titles, descriptions, canonicals and sharing metadata. They are fully prerendered from their actual React components; headings, navigation, service descriptions and legal text are included in the initial HTML.
- The Media service introduction remains readable while live package data loads or fails. Other live catalogue data still loads on the client.
- Core service headings explicitly name their services. The homepage identifies creative services.
- /download links to the official com.focsera.focsera Google Play listing and includes Android application structured data without fabricated prices or ratings.
- Support email is info.focsera@gmail.com and phone is +91 95158 03954, confirmed by the user. Public email, phone and WhatsApp links were standardized.
- Organization structured data uses the approved support details and omits unconfirmed locations, hours and language claims.
- One client component owns metadata to avoid competing effects and stale titles during navigation.
- The sitemap contains only the 14 core canonical URLs. It excludes private pages, generated service/location pages and redirect aliases; it does not invent modification dates.
- All 680 existing generated service/location routes remain usable and get their own static metadata, canonical URL and initial noindex directive. They need content/coverage review before indexing. They have HTML summaries rather than fully prerendered catalogue details.
- Known application routes retain explicit hosting rewrites. The universal homepage fallback was removed, and a static 404 page was added. Unknown static URLs can now receive the provider's real 404 response. Dynamic gallery/game identifiers still require application data validation.
- Account, booking, payment, verification and event-admin routes have noindex controls. Authentication remains responsible for privacy.
- Preview builds emit noindex when VERCEL_ENV is not production; client navigation also prevents indexing on nonproduction hostnames.
- Removed sample providers with fabricated verification/ratings and sample packages from homepage fallbacks. When live data is unavailable, visitors see enquiry/app links instead.
- Generated catalogue data no longer supplies raw structured data to the page. The refresh generator no longer fabricates ratings/review counts or offers and no longer labels services as local businesses with an assumed address.
- Page modules and the interior map load separately. The main JavaScript build artifact fell from roughly 1.24 MB to 0.52 MB before compression; this is a bundle-size comparison, not a field performance measurement.
- Builds use checked-in catalogue data without contacting Supabase. The old refresh scripts remain available for deliberate data updates.
- Added optional timestamps to the generated category data type; repository type checking passes.

## Validation

Run:

    npm run build
    npm run typecheck
    npm run check:seo

The SEO check validates all core HTML pages, one H1 per page, canonical URLs, approved support details, local links, JSON-LD parsing, sitemap membership, generated-route noindex and hosting configuration. Actual hosted status codes/redirects must be checked after deployment. Existing build warnings include a missing ArenaXDraft1.jpg reference, large catalogue/admin chunks and an old browser-data metadata; large catalogue/admin chunks remain performance tasks.

## Still requires business or account access

- Recheck apex DNS and TLS after the registrar changes propagate. The www site already passes HTTPS, page, redirect, indexing and real-404 HTTP checks. Production was deployed and verified on 2026-10-31 at https://www.focsera.in. Apex DNS propagation still needs verification.
- Confirm real service areas, inclusions/exclusions, availability, prices, business hours and operational/payment claims. Hyderabad was confirmed by the user; remote-service coverage remains unconfirmed.
- Review generated location/service content for repetitive copy, unsupported claims and stale or stock imagery before enabling indexing.
- Supply genuine portfolio projects and testimonials with permission. Promotional illustrations and stock images are not proof of completed work.
- Review remaining marketing claims against actual operations. The general FAQ now avoids unconfirmed verification/payment promises and includes answers in initial HTML.
- Confirm domain renewal, ownership, account security and hosting access. Use deployment protection or response-level noindex for staging outside Vercel.
- Configure Android App Links with the real Play signing SHA-256 certificate and Android manifest, then test installed/uninstalled and signed-in/out behavior. No fingerprint was invented or published.
- Verify Search Console ownership, submit /sitemap.xml, inspect rendered core pages and selected canonicals, and request indexing after deployment.
- Validate deployed structured data and social sharing previews. No rich-result appearance is guaranteed.
- Test real-device/mobile layouts, accessibility and Core Web Vitals. Static HTML assertions do not replace browser testing.
- Exercise enquiry/authentication/payment backends using authorized test accounts. No real enquiry, booking or payment was submitted.
- Agree on measurement/consent requirements before connecting an analytics destination. App-download/enquiry click events and confirmed contact-form success events are wired; no external analytics destination was added.

## References consulted

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- https://vercel.com/docs/project-configuration/vercel-json

## Production release — 2026-10-31

- Live site: https://www.focsera.in
- Vercel project/scope: focseraoff-gits-projects/focserasite
- Deployment: dpl_2aw4P8YSwBWyy5aNH1fFUTJZBSgP
- Immutable deployment URL: https://focserasite-ragxlf38p-focseraoff-gits-projects.vercel.app (Vercel authentication protected)
- Production deployment was staged, checked through authenticated Vercel curl, promoted, and then checked through the public www domain.
- Public HTTP verification passed for 14 core routes, unique canonical URLs, index directives, sitemap/robots.txt, JPEG sharing asset, existing-route redirects, private/generated noindex controls and a genuine missing-route 404.
- Added /faq with native disclosure elements; all answers are present in initial HTML. Added booking preparation, exclusions/quotation questions and policy links to six core service routes.
- Added a 1200 x 630 sharing image and compressed campaign imagery from 16,069,426 to 1,083,710 bytes combined.
- Compressed large journey photos from 78,216,334 to 935,854 bytes combined. Original source images are retained.
- Compressed the 119,718,636-byte PromptX video to 8,543,502 bytes, preserving its complete duration and original audio. The decorative player skips video on small screens, reduced-motion or data-saver settings; showcase playback loads on demand. The original source video is retained but excluded from deployment uploads.
- No brochure/pitch download actions are displayed. Interiors uses scoped dark styling instead of conflicting legacy/light wrappers.
- Analytics events are wired without including form contents, phone numbers or email addresses in event properties. A reporting destination and consent decisions remain separate.
- Visual/browser QA and real-user Core Web Vitals were not verified. Earlier browser access to local preview was declined.

To repeat production checks:

    npm run check:seo:live

For Search Console, verify the focsera.in Domain property (DNS TXT from Google) or the https://www.focsera.in/ URL-prefix property. Submit https://www.focsera.in/sitemap.xml and use URL Inspection on the core pages. No Search Console verification token was supplied or invented.


### DNS verification after registrar cleanup

The authoritative ns09.domaincontrol.com server returned only 216.198.79.1 after cleanup. Vercel's subsequent domain inspection stopped reporting a configuration warning. A connection using that authoritative address, with normal TLS hostname/certificate verification enabled, returned HTTPS 307 to https://www.focsera.in/ and HTTP 308 to HTTPS. Some public resolvers and the local resolver still returned old parking addresses at the time of verification; allow cached DNS to expire. The existing platform apex redirect uses 307 even though the repository rule requests a permanent redirect; review the platform redirect status when next adjusting domain settings.

Search Console verification, confirmed geographic/remote coverage and the Play signing SHA-256 fingerprint have been requested from the user. The 680 generated pages remain noindex while coverage/content review is pending. No portfolio claims, signing fingerprints, reviews or verification tokens were invented.


## Confirmed business and Android association update

- User confirmed Hyderabad as the service area. The homepage, contact page, core service booking guidance and Organization areaServed now state Hyderabad. No additional cities or remote-delivery promises were added.
- User supplied the Play signing certificate SHA-256 fingerprint 48:A0:14:31:AB:4E:49:64:2D:FC:57:9D:A0:BD:B7:52:50:F1:F0:6D:6F:12:7C:E8:96:2A:BA:5A:43:B1:B0:08 for com.focsera.focsera.
- Added public/.well-known/assetlinks.json with delegate_permission/common.handle_all_urls and an application/json response header. Website verification applies to www.focsera.in. The app repository/manifest is not present here; Android manifest autoVerify, supported URL routes and installed-device verification still require testing. The apex domain currently redirects at the Vercel domain layer, so do not assume its association endpoint is independently verified.
- All 680 generated service/location pages stay noindex pending individual content review.
- Search Console instructions supplied: Add property > URL prefix > https://www.focsera.in/ > Continue > Other verification methods > HTML tag. The public verification meta tag is still needed before it can be deployed. Domain properties use DNS verification instead of an HTML tag.

### Association release verification — 2026-10-31

Deployed and promoted dpl_A8XG1GcUaUjD2VerG89w2SiyGGGF to https://www.focsera.in. Authenticated staged checks and the public live SEO suite passed. The public https://www.focsera.in/.well-known/assetlinks.json endpoint returned HTTP 200 with application/json. Google's public Digital Asset Links check returned linked: true for the supplied package/fingerprint and www origin. This verifies the website-side association; Android manifest configuration and installed-device route handling have not been tested. Hyderabad is now visible in the homepage, contact information, service booking guidance and Organization structured data. Google Search Console HTML verification is still pending the user's public meta tag.
