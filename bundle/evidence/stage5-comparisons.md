# Scans after removing the free-call claim (2026-12-02T13:47:07Z)

Source file: final/index.html. Dumps: evidence/text-dump-ID.txt, evidence/text-dump-EN.txt (rendered text after real clicks).

## State comparisons (run in browser, text equality, both viewports)
- EN via header == EN via footer: true at 1440, true at 390
- ID initial == ID after return via header: true at 1440 and 390
- ID initial == ID after return via footer: true at 1440 and 390
- ID text 1440 == 390: true. EN text 1440 == 390: true
- Geometry table (bbox-table.md) is unchanged: only FAQ answer text changed, FAQ is collapsed by default.

## Counts (0 expected)
em dash in source: 0, in ID dump: 0, in EN dump: 0
en dash in source: 0, in ID dump: 0, in EN dump: 0
OPZSI uppercase in ID dump: 0, in EN dump: 0
<img/<svg/<picture in source: 0
gratis (any case) in source: 0, ID dump: 0
free, no cost, no charge, complimentary, tanpa biaya, bebas biaya, cuma-cuma in source: 0, EN dump: 0
discovery / pilot batch in ID dump: 0

## Dictionary audit
ID keys: 91, EN keys: 91, distinct data-i18n used in HTML: 91
Missing in EN (in ID): []
Missing in ID (in EN): []
Used in HTML, missing in ID: []
Used in HTML, missing in EN: []
Orphan dict keys (not used in HTML): []

## Remaining wording near the call (not a free claim)
evidence/text-dump-ID.txt:23:Tanpa komitmen. Kalau kami bukan pihak yang tepat, kami akan bilang terus terang.
evidence/text-dump-ID.txt:71:30 menit, tanpa komitmen. Ceritakan kondisi SharePoint Anda sekarang: versi, masalahnya, dan targetnya.
evidence/text-dump-EN.txt:23:No commitment. If we are not the right fit, we will tell you straight.
evidence/text-dump-EN.txt:71:30 minutes, no commitment. Tell us about your SharePoint today: version, problems, and goals.

## FAQ cost answer now
evidence/text-dump-ID.txt:111:Tergantung ruang lingkup. Ruang lingkup dikunci dulu di tahap pemetaan awal, jadi Anda menerima angka tetap sebelum pengerjaan dimulai, bukan tagihan yang membengkak di tengah jalan. Diskusi awal 30 menit dipakai untuk pemetaan awal dan ruang lingkup.
evidence/text-dump-EN.txt:111:It depends on scope. Scope is locked in the initial mapping stage, so you get a fixed figure before work starts, not an invoice that grows halfway through. The 30-minute intro call is used for initial mapping and scope.
