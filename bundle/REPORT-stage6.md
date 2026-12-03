# Stage 6 report: Optima Zetta Inovasi, polish of mockup v9

Branch `polish/berkelas-v10`. Deliverable: `bundle/final/index.html` plus `bundle/final/assets/fonts/` (13 woff2). Baseline kept at `bundle/baseline/mockup-opzsi-com.html`. Not pushed, not deployed.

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
- Every commit on this branch touches only `bundle/` inside the company-site repo. Nothing is pushed, nothing is deployed.

## Evidence in the bundle
| Item | File |
| --- | --- |
| Full-page ID, 1440 and 390 | `evidence/screenshots/id-1440-full.png`, `id-390-full.png` |
| Full-page EN via header, 1440 and 390 | `en-1440-full.png`, `en-390-full.png` |
| Full-page EN via footer, 1440 and 390 | `en-1440-full-via-footer.png`, `en-390-full-via-footer.png` |
| ID after returning from EN | `id-1440-after-return.png`, `id-390-after-return.png` |
| Arrow close-ups at 2x, ID and EN | `arrow-2x-*.png` |
| Text dumps | `evidence/text-dump-ID.txt`, `evidence/text-dump-EN.txt` |
| Comparisons and word scans | `evidence/stage5-comparisons.md` |
| getBoundingClientRect table | `evidence/bbox-table.md` |
| Fonts and arrows | `evidence/font-verification.md`, `font-files-verification.txt`, `font-fetch-summary.txt` |
| PR 6659 live check | `evidence/pr-6659-check.txt` |
| Link status | `evidence/link-status.txt` |

## What was verified (final file)
- Language switching: EN via header equals EN via footer, text identical, at 1440 and 390. ID after returning through the header or footer equals the first ID load, at both. ID and EN text are identical across 1440 and 390. Each run logged the active language after every click.
- Dictionaries: 92 keys each, 0 missing, 0 orphan. Default HTML equals the ID dictionary.
- Scans: em dash 0, en dash 0, `OPZSI` in visible text 0, img/svg/picture/video/canvas 0, `url(` only for the 13 fonts, U+2192 and U+2197 in source 0, `gratis` 0, `free`/`no cost`/`tanpa biaya` and equivalents 0, "angka tetap", "harga tetap", "fixed figure", "fixed price" 0, `discovery` and `pilot batch` in ID 0, third-party font or script 0. Locked terms present: "pemetaan awal" 2, "batch uji coba" 2.
- Geometry (`bbox-table.md`): header 1440 x 79 and 390 x 133. Header CTA 162.97 x 49.92 (ID) and 201.38 x 49.92 (EN) at 1440; 138.86 x 47.44 (ID) and 173.3 x 47.44 (EN) at 390. Four language buttons 52 x 44 in both languages at both viewports. Every link, button and summary is at least 44px high at 1440, 900, 560, 390 and 360 in ID and EN. No horizontal overflow.
- Fonts painted: H1 and H2 Manrope ExtraBold, body Inter, mono labels JetBrains Mono, both viewports, local files only, 0 third-party requests.
- Arrows: 10 CSS arrows, none zero-width. The 9 link arrows sit on the text baseline (0px offset); the inline arrow is 0.31em above baseline. Checked at 1440 and 390, ID and EN, and on 2x screenshots. No empty boxes remain.
- Screenshots read as images at both viewports and in both languages (hero, credentials, case study with the PR row, FAQ, contact, footer): no clipped text, no covered label, no overflow, CTA visible in the mobile header. One spacing defect found on mobile (long PR link wrapped onto the label) and fixed.
- Process note: the browser page is shared, so tool calls fired in one batch can interleave. Evidence was therefore captured one call at a time, and each dump was checked for the expected language and viewport before use. Two dumps that failed that check were discarded and re-taken.

## What was not verified
- `pos.opzsi.com` and the GitHub, LinkedIn and company URLs: no HTTP status. Direct HTTP is blocked here (`link-status.txt`). `git ls-remote` on `afahru/opzsi` returns commit `6d771b4`, and the PR was read through the GitHub REST API. Neither is an HTTP 200 for the live product.
- The POS scope list was confirmed by Muse from the POS README, not by opening the live app.
- Hover and focus look were checked by computed style and a Tab press, not in a recorded screenshot.

## Change report per section (all rounds)
- **Header:** 44px targets, skip link, ID/EN buttons 52 x 44.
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
5. Not pushed, not deployed.

## Estimated scores (mine, not Muse's)
| Dimension | Estimate | Reason and evidence |
| --- | ---: | --- |
| ART | 9.3 | Real fonts verified live at both viewports. Section rhythm, step and spec alignment fixed. The nine empty-box arrows are gone, replaced by baseline-aligned CSS arrows (`arrow-2x-*.png`, offsets in `font-verification.md`). Not higher: the mobile header is two rows (133px), and the CSS arrows are a drawn stand-in, not the font's own glyph. |
| CONTENT | 9.0 | Three checkable public items now: live product, public repo, and PR 6659, whose status was read live from GitHub and worded as open, not merged, no human review. Unsourced lines were removed earlier. Not 9.5: no result numbers or client names exist, the PR is not merged, and live status of `pos.opzsi.com` could not be checked from here. |
| BAHASA | 9.0 | ID and EN complete in every section with render and text evidence at both viewports. Locked terms present. Indonesian copy still keeps common loanwords (live, stack, repo, commit, backup, void, training, tenant, site). An Indonesian-speaker pass by Muse is needed for 9.5. |
| NON AI SLOP | 9.3 | 0 em and en dashes, free-call claim and fixed-price promise removed, performative lines removed earlier, word scans re-run. Remaining risk: "Kami lebih memilih menolak pekerjaan di luar keahlian" in the FAQ is a principle, not a checkable fact. |
| STRUKTUR | 9.2 | Nav order correct, How We Work before Case Studies, one CTA label, all targets measured at 44px or more at five widths in both languages, language buttons 52 x 44. Not higher: two-row mobile header and no live status for external links. |

All five estimates are above the 8.5 gate. None is claimed at 9.5.
