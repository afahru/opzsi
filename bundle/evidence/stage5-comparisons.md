# Stage 5 scans and comparisons, after the four owner decisions (2026-12-02T23:55:36Z)

Source: final/index.html. Dumps: evidence/text-dump-ID.txt and evidence/text-dump-EN.txt (rendered text, 1440, after real clicks).

## State comparisons (run in browser, 1440 and 390, each run logged its language after every click)
- EN via header == EN via footer: true at 1440 and at 390
- ID initial == ID after return via header: true at both
- ID initial == ID after return via footer: true at both
- ID text 1440 == ID text 390: true. EN text 1440 == EN text 390: true

## Forbidden items (0 expected)
em dash: source 0, ID dump 0, EN dump 0
en dash: source 0, ID dump 0, EN dump 0
OPZSI uppercase: ID dump 0, EN dump 0
img, svg, picture, video, canvas tags in source: 0
CSS url( uses (fonts only): 13; non-font url(: 0
broken arrow glyph U+2192 / U+2197 in source: 0
gratis (any case): source 0, ID dump 0
free / no cost / no charge / complimentary / tanpa biaya / bebas biaya / cuma-cuma: source 0, EN dump 0
fixed-price wording (angka tetap, harga tetap, fixed figure, fixed price, fixed-price): source 0
discovery / pilot batch in ID dump: 0
Google font or third-party URLs loaded by the page (link/script/src): 0

## Dictionary audit
ID keys: 92, EN keys: 92, distinct data-i18n used in HTML: 92
Missing in EN (in ID): []
Missing in ID (in EN): []
Used in HTML, missing in ID: []
Used in HTML, missing in EN: []
Orphan dict keys (not used in HTML): []

## Locked words still present
pemetaan awal in ID dump: 2
batch uji coba in ID dump: 2

## Remaining wording about the call, kept on purpose (owner decision 4)
evidence/text-dump-ID.txt:23:Tanpa komitmen. Kalau kami bukan pihak yang tepat, kami akan bilang terus terang.
evidence/text-dump-ID.txt:72:30 menit, tanpa komitmen. Ceritakan kondisi SharePoint Anda sekarang: versi, masalahnya, dan targetnya.
evidence/text-dump-EN.txt:23:No commitment. If we are not the right fit, we will tell you straight.
evidence/text-dump-EN.txt:72:30 minutes, no commitment. Tell us about your SharePoint today: version, problems, and goals.

## FAQ cost answer now
evidence/text-dump-ID.txt:115:Tergantung ruang lingkup. Ruang lingkup dikunci dulu di tahap pemetaan awal. Diskusi awal 30 menit dipakai untuk pemetaan awal dan ruang lingkup. Biaya dibahas setelah ruang lingkup jelas.
evidence/text-dump-EN.txt:115:It depends on scope. Scope is locked first, in the initial mapping stage. The 30-minute intro call is used for initial mapping and scope. Cost is discussed after scope is clear.

## PR 6659 line
evidence/text-dump-ID.txt:103:Pull request terbuka di pnp/sp-dev-fx-webparts atas nama afahru: Add react-copilot-oversharing-readiness sample. Statusnya masih open, belum merged, dan belum ada review manusia. Label Sample validation: Success, 13 commit, 50 file, unit test 43 dari 43 lulus. Diverifikasi live di tenant developer, 11 site ter-index termuat. Versi 1.3.4.0, SPFx 1.24.1.
evidence/text-dump-EN.txt:103:Open pull request in pnp/sp-dev-fx-webparts by afahru: Add react-copilot-oversharing-readiness sample. It is still open, not merged, and has no human review yet. Label Sample validation: Success, 13 commits, 50 files, unit tests 43 of 43 passed. Verified live in a developer tenant, where 11 indexed sites loaded. Version 1.3.4.0, SPFx 1.24.1.
