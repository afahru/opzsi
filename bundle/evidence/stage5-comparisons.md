# Stage 5 scans and comparisons, after mobile header, step titles and ID polish (2026-12-03T00:57:23Z)

Source: final/index.html. Dumps: evidence/text-dump-ID.txt and evidence/text-dump-EN.txt (rendered text at 1440 after real clicks).

## State comparisons (browser; the active language was logged after every click)
- 1440: EN via header == EN via footer: true. ID after return via header == first ID load: true. ID after return via footer == first ID load: true.
- 390: header ID/EN buttons are not shown (moved to the footer). EN via footer, run 1 == run 2 after a fresh load: true. ID after return via footer == first ID load: true.
- 360: same two checks: true.
- ID text 1440 == 390: true. EN text 1440 == 390: true.

## Forbidden items (0 expected)
em dash: source 0, ID dump 0, EN dump 0
en dash: source 0, ID dump 0, EN dump 0
OPZSI uppercase: ID dump 0, EN dump 0
img, svg, picture, video, canvas tags: 0; non-font url(: 0
U+2192 / U+2197 in source: 0
gratis: 0. free / no cost / tanpa biaya and equivalents: 0
fixed-price wording: 0
merged/accepted claims about the PR (diterima, accepted, approved, sudah merged): 0
discovery / pilot batch in ID dump: 0
third-party link or script: 0

## Language and title checks
ID dump: 'Stack' as a word: 0, 'stack-nya': 0, label 'Teknologi' lines: 5
EN dump: 'Stack' label lines: 5
ID dump: 'Training': 0, 'slide': 0, 'live' as a word: 0, 'ter-index': 0
Step titles ID: Diskusi awal|Pemetaan dan lingkup tetap|Bukti konsep / implementasi|Pelatihan dan serah terima|
Step titles EN: Intro call|Mapping and fixed scope|Proof of concept or build|Training and handover|
Locked terms: pemetaan awal 2, batch uji coba 2

## Dictionary audit
ID keys: 93, EN keys: 93, distinct data-i18n used in HTML: 93
Missing in EN (in ID): []
Missing in ID (in EN): []
Used in HTML, missing in ID: []
Used in HTML, missing in EN: []
Orphan dict keys (not used in HTML): []

## PR wording on the page
evidence/text-dump-ID.txt:103:Pull request terbuka di pnp/sp-dev-fx-webparts atas nama afahru: Add react-copilot-oversharing-readiness sample. Statusnya masih open, belum merged, dan belum ada review manusia. Label Sample validation: Success, 13 commit, 50 file, unit test 43 dari 43 lulus. Diverifikasi langsung di tenant developer, 11 site terindeks termuat. Versi 1.3.4.0, SPFx 1.24.1.
evidence/text-dump-EN.txt:103:Open pull request in pnp/sp-dev-fx-webparts by afahru: Add react-copilot-oversharing-readiness sample. It is still open, not merged, and has no human review yet. Label Sample validation: Success, 13 commits, 50 files, unit tests 43 of 43 passed. Verified live in a developer tenant, where 11 indexed sites loaded. Version 1.3.4.0, SPFx 1.24.1.
