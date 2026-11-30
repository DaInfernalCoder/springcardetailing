# Spring Mobile Car Detailing Co — launch handoff

Outcome: full make-gmb launch. Sumit approved domain + number 2026-11-30.

## Confirmed
- Name: Spring Mobile Car Detailing Co (car detailing)
- Address: 3731 Grand Parkway Frontage Rd, Spring, TX 77386 (Census could not geocode; map pin approx 30.12431,-95.368717 on East frontage rd — verify)
- Domain: springcardetailing.us — registered 2026-11-30, 1yr, autoRenew false, still on Spaceship launch nameservers
- Phone: +1 346-646-5341 (GHL Home Service, bought 2026-11-30, $1.15/mo). Friendly name + whisper NOT yet configured.
- Registries: GMB-PHONE-ASSIGNMENTS.csv (#60) and GMB-ADDRESS-ASSIGNMENTS.csv (#62) done.
- /map planned pin added (Redis gmbreview:gmb-map:planned:v1, id 5a594cff-...). Remove/convert when live.

## State (2026-11-30)
- Site live: https://springcardetailing.us (Worker springcardetailing, repo DaInfernalCoder/springcardetailing, push deploys). seo_check 0 BLOCK, CWV OK. Generator: ~/gmb-build/rebuild/site_spring.py + sp_content.py + sp_more.py.
- Cloudflare zone active, apex+www attached, Always Use HTTPS on, Purelymail DNS imported.
- Scheduler: business + routes deployed, sync file copied to Hetzner. /scheduling live.
- GHL number configured (friendly name, call connect off, whisper on). Call routing target (team member) NOT set.
- Quote roster entry + logo pushed to Review Kit. Sheet: Backlinks row A-C added (password pending).
- /make queued (no account capacity: unassigned). GMB pack complete (logo, 4 covers, 4 business photos, GMB-INFO, SOURCES).
- Planned /map pin still present; remove when the live GMB is added by /make.

## Remaining
- Sumit: run `bash "_GMB Operations/mailbox-setup/finish-mailboxes.sh" "_GMB Operations/mailbox-setup/mailboxes-batch-2026-11-30-spring.txt"`
- Sumit: Search Console Domain property + TXT token
- Create GMB on Google (name, address, pack), then paste Maps link in /make
- Other tracking systems (profile-links, addresses, names, rank-grid, /map) get added by the /make worker after the Maps link
