# Stage 5 scans and comparisons, after the three small fixes (2026-12-03T00:25:00Z)

Source: final/index.html. Dumps: evidence/text-dump-ID.txt and evidence/text-dump-EN.txt (rendered text, 1440, after real clicks).

## State comparisons (browser, 1440 and 390; each run logged the active language after every click)
- EN via header == EN via footer: true at 1440 and at 390
- ID initial == ID after return via header: true at both
- ID initial == ID after return via footer: true at both
- ID text 1440 == 390 and EN text 1440 == 390: true (checked in stage5b.js)

## Forbidden items (0 expected)
em dash: source 0, ID dump 0, EN dump 0
en dash: source 0, ID dump 0, EN dump 0
OPZSI uppercase: ID dump 0, EN dump 0
img, svg, picture, video, canvas tags in source: 0
url( uses: 13 (all fonts; non-font: 0)
U+2192 / U+2197 in source: 0
gratis: source 0. free / no cost / no charge / tanpa biaya and equivalents: source 0
fixed-price wording (angka tetap, harga tetap, fixed figure, fixed price): source 0
discovery / pilot batch in ID dump: 0
third-party link or script in source: 0

## Language fixes
'live' as a word in ID dump (was 3): 0
'tayang' in ID dump: 2
old EN phrase 'in order for banks' in EN dump: 0
dt labels in case table, ID: 95:Bukti 98:Bukti lain 101:Bukti kontribusi 
dt labels in case table, EN: 95:Proof 98:More proof 101:Contribution 

## Dictionary audit
ID keys: 93, EN keys: 93, distinct data-i18n used in HTML: 93
Missing in EN (in ID): []
Missing in ID (in EN): []
Used in HTML, missing in ID: []
Used in HTML, missing in EN: []
Orphan dict keys (not used in HTML): []

## Locked words
pemetaan awal in ID dump: 2
batch uji coba in ID dump: 2

## Hero lead and cost answer
evidence/text-dump-ID.txt:19:Kami rapikan SharePoint dan Microsoft 365 untuk bank, manufaktur, dan instansi pemerintah. Intranet yang dipakai tiap hari, bukan yang bagus saat demo lalu sepi setelah diluncurkan.
evidence/text-dump-EN.txt:19:We organize SharePoint and Microsoft 365 for banks, manufacturers, and government agencies. The goal is an intranet people use every day, not one that looks good in a demo and goes quiet after launch.
evidence/text-dump-ID.txt:115:Tergantung ruang lingkup. Ruang lingkup dikunci dulu di tahap pemetaan awal. Diskusi awal 30 menit dipakai untuk pemetaan awal dan ruang lingkup. Biaya dibahas setelah ruang lingkup jelas.
evidence/text-dump-EN.txt:115:It depends on scope. Scope is locked first, in the initial mapping stage. The 30-minute intro call is used for initial mapping and scope. Cost is discussed after scope is clear.
evidence/text-dump-ID.txt:41:Produk kami sendiri, sudah tayang. Lihat studi kasus di bawah.
evidence/text-dump-ID.txt:83:Satu produk yang sudah tayang dan bisa Anda cek sendiri.
evidence/text-dump-EN.txt:41:Our own product, live now. See the case study below.
evidence/text-dump-EN.txt:83:One live product you can check for yourself.
