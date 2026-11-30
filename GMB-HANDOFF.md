# Spring Mobile Car Detailing Co — launch handoff

Outcome: full make-gmb launch. Sumit approved domain + number 2026-11-30.

## Confirmed
- Name: Spring Mobile Car Detailing Co (car detailing)
- Address: 3731 Grand Parkway Frontage Rd, Spring, TX 77386 (Census could not geocode; map pin approx 30.12431,-95.368717 on East frontage rd — verify)
- Domain: springcardetailing.us — registered 2026-11-30, 1yr, autoRenew false, still on Spaceship launch nameservers
- Phone: +1 346-646-5341 (GHL Home Service, bought 2026-11-30, $1.15/mo). Friendly name + whisper NOT yet configured.
- Registries: GMB-PHONE-ASSIGNMENTS.csv (#60) and GMB-ADDRESS-ASSIGNMENTS.csv (#62) done.
- /map planned pin added (Redis gmbreview:gmb-map:planned:v1, id 5a594cff-...). Remove/convert when live.

## Tasks
- [x] domain, number, registries, planned pin
- [ ] GHL friendly name "Spring Mobile Car Detailing Co", call connect off, whisper "Spring Mobile Car Detailing Co"
- [x] Cloudflare zone (Free, NS hasslo/vivienne.ns.cloudflare.com) + Spaceship nameservers saved 2026-11-30; activation pending propagation
- [ ] original site (own palette/type/layout/logo/copy/photos; ref ~/gmb-build/rebuild/engine.py) + repo springcardetailing + deploy + SEO gate
- [ ] scheduler (src/businesses.json, routes, deploy, sync copy), mailbox batch + DNS, quote roster, Review Kit
- [ ] sheet rows, GMB pack, enqueue-gmb to /make, Search Console prompt

Next action: GHL number config, then build original site (site_spring.py in ~/gmb-build/rebuild, own design; Cypress is the latest reference for engine usage only).
