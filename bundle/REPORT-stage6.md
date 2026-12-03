# Stage 6 report: Optima Zetta Inovasi, polish of mockup v9

Branch `polish/berkelas-v10`. Deliverable: `bundle/final/index.html` plus `bundle/final/assets/fonts/` (13 woff2). Baseline kept at `bundle/baseline/mockup-opzsi-com.html`. Pushed at a32867d for review; later commits are local. Not deployed.

Status: **verified, with the open items listed below.** Scores are my estimates. Muse scores independently.

## Owner decisions applied in this round
1. **Arrows:** the broken characters U+2192 and U+2197 are gone. Ten small arrows are drawn in CSS (`.ar`, `.ar-r`): 9 on external links and 1 in "2007 to 2019 / Online". Colour #6D8CFF, sized in em, no image, no emoji, no new font.
2. **Second proof:** one "Bukti lain" row added in Case Studies for PR 6659, same pattern as the repo row. One new key `case1_proof3` in both languages. The section intro now says one case study and three things to check (product, repo, one open pull request).
3. **Fixed-price promise removed.** FAQ cost answer rewritten (below). Two consequential edits so the page does not contradict itself: step 2 text lost "dengan harga tetap" / "with a fixed price", and the How We Work intro lost "dan berapa biayanya" / "and what it costs". The step name "Pemetaan dan ruang lingkup tetap" / "Mapping and fixed scope" is unchanged, as instructed. "No free call" stays in force.
4. **"Tanpa komitmen" / "No commitment"** kept in the hero note and in step 1, unchanged.

### Decision recorded after commit ac721d9 (owner and Muse)
- The two consequential edits stay removed, not restored: "dengan harga tetap" / "with a fixed price" in step 2, and "dan berapa biayanya" / "and what it costs" in the How We Work intro. Reason given: the first is the same fixed-price promise already removed, and the second implies a price is given at that step, which is not confirmed.
- The step name "Pemetaan dan ruang lingkup tetap" / "Mapping and fixed scope" stays unchanged.
- Muse checked the PR 6659 description live. Title, version 1.3.4.0, SPFx 1.24.1, 43 of 43 tests, and 11 sites all match the wording on the page. My live read of state open, not merged, 0 reviews is accepted. The re-check on deploy day is still required.
- Effect on the site: none. `bundle/final/index.html` and all evidence files are unchanged by this decision. Only this record was added.

### New FAQ cost answer
- ID: "Tergantung ruang lingkup. Ruang lingkup dikunci dulu di tahap pemetaan awal. Diskusi awal 30 menit dipakai untuk pemetaan awal dan ruang lingkup. Biaya dibahas setelah ruang lingkup jelas."
- EN: "It depends on scope. Scope is locked first, in the initial mapping stage. The 30-minute intro call is used for initial mapping and scope. Cost is discussed after scope is clear."

### PR 6659 line, as shown
- ID: "Pull request terbuka di pnp/sp-dev-fx-webparts atas nama afahru: Add react-copilot-oversharing-readiness sample. Statusnya masih open, belum merged, dan belum ada review manusia. Label Sample validation: Success, 13 commit, 50 file, unit test 43 dari 43 lulus. Diverifikasi live di tenant developer, 11 site ter-index termuat. Versi 1.3.4.0, SPFx 1.24.1."
- EN: "Open pull request in pnp/sp-dev-fx-webparts by afahru: Add react-copilot-oversharing-readiness sample. It is still open, not merged, and has no human review yet. Label Sample validation: Success, 13 commits, 50 files, unit tests 43 of 43 passed. Verified live in a developer tenant, where 11 indexed sites loaded. Version 1.3.4.0, SPFx 1.24.1."
- Link: `https://github.com/pnp/sp-dev-fx-webparts/pull/6659`.
- Checked against GitHub today through the REST API (`evidence/pr-6659-check.txt`): state open, merged false, draft false, 13 commits, 50 files, label "Sample validation: Success", 0 reviews, 0 review comments, comments only from `github-actions[bot]`. The 43/43 tests, the 11 sites, version 1.3.4.0 and SPFx 1.24.1 come from the PR description. The wording says "11 indexed sites loaded" because that is what the description states. "Belum ada review manusia" is true as of this check and will go stale if a reviewer comments. Re-check before deploy.

## Standing owner order: do not touch pos.opzsi.com
Owner order, in force for all work on this project: `pos.opzsi.com` is a live product and a read-only reference. No edit, no deploy, no change to its code, data, or hosting, and no PR or change request against it. The only permitted uses are a link to it from the company site, and a read-only check that it renders.

Status of this work against the order:
- No action of any kind has been taken on `pos.opzsi.com`. Its only appearances are as link targets in `bundle/final/index.html` (credential cell, case-study proof row, footer link).
- The only contact attempted was a read-only HTTP GET from the sandbox for the link-status check (`evidence/link-status.txt`). It did not connect (blocked, curl exit 7), so nothing was read or sent.
- Every commit on this branch touches only `bundle/` inside the company-site repo. The branch was pushed at c558041 (company-site repo only) for review; nothing is deployed.

## Round 3: mobile header, step titles, ID polish (this round)
Muse scored the pushed branch at a32867d: ART 9.3, CONTENT 9.0, BAHASA 9.2, NON AI SLOP 9.3, STRUKTUR 9.3. Four items were requested. No new fact was added.
1. **Mobile header is one row (ART, STRUKTUR).** At 390 and 360 the header went from 133px (two rows) to **61px** (one row). It now holds the logo and the CTA, both at full size; the CTA is 44px high in ID and EN. Header side padding is 16px and the logo is 14px at 560px and below. Below 340px the CTA may wrap to two lines inside its 44px button so nothing overflows (320px, EN: "Book a 30- / Minute Call").
   - **Trade-off, please read:** the ID/EN buttons could not fit beside the logo and CTA. Measured: at 390 the English CTA alone is 165px, the two language buttons are 110px, and the logo is 151px, which is 426px against 358px available, and 360px is narrower. The brief allowed moving the buttons to the footer on mobile only if the header cannot fit them, so at 560px and below they are hidden in the header and live in the footer, still 52 x 44. A visitor on a phone has to scroll to the footer to switch language. If you would rather keep the switch at the top on mobile, the cost is a two-row header again. No automatic language detection was added.
   - Also fixed while testing small screens: horizontal overflow at 340px and below in EN (the contact button, now allowed to wrap, and the "pos.opzsi.com" credential at 17px), and the credential link now has a 44px minimum height at every width.
2. **Step titles (ART).** All four titles now fit on one line at 1440 and at 390, and the two-line minimum height is removed. ID: "Diskusi awal", "Pemetaan dan lingkup tetap", "Bukti konsep / implementasi", "Pelatihan dan serah terima". EN: "Intro call", "Mapping and fixed scope", "Proof of concept or build", "Training and handover". Meaning unchanged, body text unchanged, order unchanged. Measured: every title is 23px high (one line) at 1440, 900, 560, 390, 360, 340, and 320, and the four body texts start on the same line (`stepBodyAligned: true` for all). This shortens the step names after the earlier instruction to keep step 2's name; the newer instruction replaced it. The word "ruang" was dropped in "lingkup tetap" and "implementation" became "build" in EN.
3. **ID language polish (BAHASA).** The ID label "Stack" is now "Teknologi" (service cards and case table), and "lingkup dan stack-nya" is "lingkup dan teknologinya". EN keeps "Stack". Loanwords replaced where a natural word exists: "Training" to "Pelatihan" (title and text), "untuk input" to "untuk pengisian data", "bukan slide" to "bukan presentasi", "tools" to "alat", "ter-index" to "terindeks". The scope line is punctuated as "pembayaran (tunai, QRIS, GoPay, OVO, kartu)", and the EN line the same way. Kept in English on purpose: repo, commit, patch, backup, tenant, site, farm, file, metadata, browser, cloud, void, pull request, open, merged. No fact changed.
4. **CONTENT and NON AI SLOP:** no attempt to force 9.5. The PR wording is unchanged: open, not merged, no human review yet. Re-read today (`evidence/pr-6659-check.txt`): state open, merged false, 0 reviews, 0 review comments, comments only from `github-actions[bot]`. No merged or accepted claim, no outcome numbers. Re-check on deploy day.

**Verified by Muse (record only, not added to the site):** the company LinkedIn page https://www.linkedin.com/company/opzsi is live: Optima Zetta Inovasi, Enterprise Technology Consultancy, the tagline matches, website https://www.opzsi.com/, founded 2026. Nothing from it was added to the page.

## Round 2 notes: Muse re-score and three small fixes (kept for history)
Muse scored the pushed branch at c558041: ART 9.3, CONTENT 9.0, BAHASA 9.0, NON AI SLOP 9.3, STRUKTUR 9.2. Three small fixes were applied under the owner delegation ("your call, yang penting scoring masuk"). Nothing else changed.
1. **Distinct label for the PR row (STRUKTUR).** The PR row no longer reuses "Bukti lain" / "More proof". New key `cs_proof3`: ID "Bukti kontribusi", EN "Contribution". I shortened the EN label from "Contribution proof" because that wrapped onto two lines in the 130px label column. All seven case labels are one line (19px) in both languages at 1440, 900, 560, 390 and 360. The dictionary has 93 keys per language, 0 missing, 0 orphan.
2. **Step titles (ART).** Measured first: at 1440, 900, 560, 390 and 360, in ID and EN, the four step titles already started at the same y and the four body texts started at the same y (the earlier grid already did this). What looked uneven is the line count: steps 2 and 3 take two lines and steps 1 and 4 one, which leaves an empty second line under the short titles. As requested, the title now has an explicit two-line minimum height (`min-height: 2 x 1.35em` when steps are in 2 or 4 columns, removed in the one-column layout). The result is the same positions, no longer dependent on grid support. The empty second line under one-line titles is still visible. Proof: `evidence/screenshots/steps-id-1440.png`, `steps-en-1440.png`, `steps-id-900.png`, and the in-browser check `stepBodyTopsAligned: true` at all ten language and width pairs.
3. **Language (BAHASA).**
   - EN hero lead: "We put SharePoint and Microsoft 365 in order for banks..." is now "We organize SharePoint and Microsoft 365 for banks, manufacturers, and government agencies. The goal is an intranet people use every day, not one that looks good in a demo and goes quiet after launch." Same meaning as the ID line, no new fact.
   - ID "live": "sudah live" is now "sudah tayang" (credential cell), and "produk yang live" is now "produk yang sudah tayang" (case-study title). "Diverifikasi live di tenant developer" became "Diverifikasi langsung di tenant developer", because "tayang" does not fit a verification statement. The word "live" now appears 0 times in the ID dump. EN still says "live" in both places, which is natural English. Tech terms with no natural Indonesian equivalent are unchanged.

## Evidence in the bundle
| Item | File |
| --- | --- |
| Full-page ID, 1440 and 390 | `evidence/screenshots/id-1440-full.png`, `id-390-full.png` |
| Full-page EN via header, 1440 and 390 | `en-1440-full.png`, `en-390-full.png` |
| Full-page EN via footer, 1440 and 390 | `en-1440-full-via-footer.png`, `en-390-full-via-footer.png` |
| ID after returning from EN | `id-1440-after-return.png`, `id-390-after-return.png` |
| Arrow close-ups at 2x, ID and EN | `arrow-2x-*.png` |
| Header crops at 390, 360, 320; step crops; services card; mobile top (round 3) | `header-id-390.png`, `header-en-390.png`, `header-id-360.png`, `header-en-360.png`, `header-en-320.png`, `steps-id-1440.png`, `steps-en-1440.png`, `services-id-1440.png`, `mobile-top-id-390.png` |
| Step titles and PR row crops (round 2) | `steps-id-1440.png`, `steps-en-1440.png`, `steps-id-900.png`, `steps-en-390.png`, `case-pr-row-id-1440.png`, `case-pr-row-en-1440.png`, `case-pr-row-*-390.png`, `case-intro-id-390.png`, `hero-en-1440.png` |
| Text dumps | `evidence/text-dump-ID.txt`, `evidence/text-dump-EN.txt` |
| Comparisons and word scans | `evidence/stage5-comparisons.md` |
| getBoundingClientRect table | `evidence/bbox-table.md` |
| Fonts and arrows | `evidence/font-verification.md`, `font-files-verification.txt`, `font-fetch-summary.txt` |
| PR 6659 live check | `evidence/pr-6659-check.txt` |
| Link status | `evidence/link-status.txt` |

## What was verified (final file)
- Language switching: EN via header equals EN via footer, text identical, at 1440 and 390. ID after returning through the header or footer equals the first ID load, at both. ID and EN text are identical across 1440 and 390. Each run logged the active language after every click.
- Dictionaries: 93 keys each, 0 missing, 0 orphan. Default HTML equals the ID dictionary.
- Scans: em dash 0, en dash 0, `OPZSI` in visible text 0, img/svg/picture/video/canvas 0, `url(` only for the 13 fonts, U+2192 and U+2197 in source 0, `gratis` 0, `free`/`no cost`/`tanpa biaya` and equivalents 0, "angka tetap", "harga tetap", "fixed figure", "fixed price" 0, `discovery` and `pilot batch` in ID 0, third-party font or script 0. Locked terms present: "pemetaan awal" 2, "batch uji coba" 2.
- Geometry (`bbox-table.md`): header 1440 x 79 (ID and EN). At 390 and 360 the header is 61px high, one row, in both languages. Header CTA at 1440: 162.97 x 49.92 (ID), 201.38 x 49.92 (EN). At 390 and 360: 130.86 x 44 (ID), 165.3 x 44 (EN). Language buttons are 52 x 44 in the header and footer at 1440, and 52 x 44 in the footer at 390 and 360 (header buttons are not shown at 560px and below). Every visible link, button, and summary is at least 44px high at 1440, 900, 560, 390, 360, 340, and 320 in ID and EN, with no horizontal overflow.
- Fonts painted: H1 and H2 Manrope ExtraBold, body Inter, mono labels JetBrains Mono, both viewports, local files only, 0 third-party requests.
- Arrows: 10 CSS arrows, none zero-width. The 9 link arrows sit on the text baseline (0px offset); the inline arrow is 0.31em above baseline. Checked at 1440 and 390, ID and EN, and on 2x screenshots. No empty boxes remain.
- Screenshots read as images at both viewports and in both languages (hero, credentials, case study with the PR row, FAQ, contact, footer): no clipped text, no covered label, no overflow, CTA visible in the mobile header. One spacing defect found on mobile (long PR link wrapped onto the label) and fixed.
- Process note: the browser page is shared, so tool calls fired in one batch can interleave. Evidence was therefore captured one call at a time, and each dump was checked for the expected language and viewport before use. Two dumps that failed that check were discarded and re-taken.

## What was not verified
- `pos.opzsi.com` and the GitHub, LinkedIn and company URLs: no HTTP status. Direct HTTP is blocked here (`link-status.txt`). `git ls-remote` on `afahru/opzsi` returns commit `6d771b4`, and the PR was read through the GitHub REST API. Neither is an HTTP 200 for the live product.
- The POS scope list was confirmed by Muse from the POS README, not by opening the live app.
- Hover and focus look were checked by computed style and a Tab press, not in a recorded screenshot.

## Change report per section (all rounds)
- **Header:** 44px targets, skip link. Desktop: logo, nav, ID/EN buttons, CTA. At 560px and below: one row of logo and CTA, 61px high; the ID/EN buttons are in the footer there.
- **Hero:** balanced H1 wrap, copy locked. "Tanpa komitmen" kept.
- **Credentials:** "13 tahun" fixed, sourced migration cell, CSS arrow in "2007 to 2019 / Online".
- **Services:** stack rows pinned to card bottom, plain Indonesian, no promised starting-environment row.
- **How We Work:** aligned steps, brief step names. Step 2 and the intro no longer mention price or cost.
- **Case study:** chip, "Waktu" row and closing line removed earlier. Intro now names three checks. Rows align on baseline. New PR row. Link spacing fixed for wrapped links.
- **About:** first person, shorter.
- **FAQ:** cost answer rewritten, no free-call and no fixed-price claim.
- **Contact and footer:** 44px targets, mobile footer stacked, CSS arrows.
- **System-wide:** one label style, visible focus ring, self-hosted fonts, no third-party request.

## Open items
1. Live status of `pos.opzsi.com`, `github.com/afahru/opzsi` and the other external URLs, to be checked outside this sandbox.
2. Re-check PR 6659 on the day of deploy: the "no human review yet" line and the open and not-merged status must still be true. Title, version, test count and site count were verified live by Muse.
3. Starting-environment row exists only for migration and SharePoint Server administration. Intranet and Power Platform have no sourced start state.
4. Still no project result numbers, client names, testimonials or founder photo. None were invented.
5. The branch was pushed at c558041 for Muse to review. Commits after that are local only until the owner says push. No PR, nothing deployed.

## Estimated scores (mine, not Muse's)
| Dimension | Muse a32867d | My estimate now | Reason and evidence |
| --- | ---: | ---: | --- |
| ART | 9.3 | 9.4 | The mobile header is one row at 61px (`header-*-390.png`, `bbox-table.md`) and the step titles are one line with the bodies on the same line, no empty line (`steps-id-1440.png`, `steps-en-1440.png`). Small-screen overflow found and fixed down to 320px. Not 9.5: the CSS arrows are a drawn stand-in, and the EN CTA wraps at 320px. |
| CONTENT | 9.0 | 9.0 | Unchanged and blocked by facts: the PR is open and not merged, there is no second case with numbers, and live status of `pos.opzsi.com` cannot be checked from here. |
| BAHASA | 9.2 | 9.4 | "Stack" is "Teknologi" in ID and EN keeps "Stack". Loanwords with natural equivalents were replaced (Pelatihan, pengisian data, presentasi, alat, terindeks). Technical terms with no natural equivalent were kept. Not 9.5: a native Indonesian read by Muse is still the real test. |
| NON AI SLOP | 9.3 | 9.3 | Unchanged. Scans re-run: 0 em dash, 0 en dash, 0 free-call or fixed-price wording, 0 merged or accepted claim about the PR. |
| STRUKTUR | 9.3 | 9.4 | The header is 61px and every visible target is measured at 44px or more at seven widths in both languages. Held back by one trade-off: on phones the language switch is only in the footer. If Muse counts that against structure, 9.3 is the fairer number. |

All five estimates are above the 8.5 gate. None is claimed at 9.5. Muse re-scores independently.
