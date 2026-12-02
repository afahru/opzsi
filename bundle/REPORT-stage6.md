# Stage 6 report: Optima Zetta Inovasi, polish of mockup v9

Branch `polish/berkelas-v10`. Deliverable: `bundle/final/index.html` plus `bundle/final/assets/fonts/` (13 woff2). Baseline kept at `bundle/baseline/mockup-opzsi-com.html`.

Status: **verified with open blockers.** Nothing here is a 9.5 claim.

## Evidence in the bundle
| Item | File |
| --- | --- |
| Full-page ID, 1440 and 390 | `evidence/screenshots/id-1440-full.png`, `id-390-full.png` |
| Full-page EN via header click, 1440 and 390 | `en-1440-full.png`, `en-390-full.png` |
| Full-page EN via footer click, 1440 and 390 | `en-1440-full-via-footer.png`, `en-390-full-via-footer.png` |
| ID after returning from EN, 1440 and 390 | `id-1440-after-return.png`, `id-390-after-return.png` |
| Text dumps (regenerated after the free-call change) | `evidence/text-dump-ID.txt`, `evidence/text-dump-EN.txt` |
| Dump comparisons and word scans (re-run after the change) | `evidence/stage5-comparisons.md` |
| getBoundingClientRect table | `evidence/bbox-table.md` |
| Fonts | `evidence/font-verification.md`, `font-files-verification.txt`, `font-fetch-summary.txt` |
| Arrow glyph proof | `evidence/font-arrow-2192.png`, `font-arrow-2197.png` |
| Link status | `evidence/link-status.txt` |
| Audits | `evidence/stage1-audit-report.md`, `stage4-audit.txt` |

## Owner decision applied: no free call
Owner said the 30-minute call is not free. "Gratis" is removed from all copy.
- Only place it appeared: the FAQ cost answer, ID `a1` and EN `a1`. The question text "Berapa biayanya? / What does it cost?" is unchanged because it does not claim the call is free.
- ID answer now ends: "Diskusi awal 30 menit dipakai untuk pemetaan awal dan ruang lingkup."
- EN answer now ends: "The 30-minute intro call is used for initial mapping and scope."
- No price, no fee, and no statement about when cost is discussed was added.
- Search result after the change: `gratis` 0 in source and ID dump. `free`, `no cost`, `no charge`, `complimentary`, `tanpa biaya`, `bebas biaya`, `cuma-cuma` 0 in source and EN dump.
- Left as is on purpose: "Tanpa komitmen" / "No commitment" in the hero note and in step 1 ("30 menit, tanpa komitmen"). It says the call carries no obligation, not that it costs nothing. Owner may want it reworded, so it is listed under open items.
- Re-run after the change: dictionary audit (91 and 91 keys, 0 missing, 0 orphan), EN header vs footer equality at 1440 and 390, ID return equality at both viewports, em dash, en dash, `OPZSI`, images. All pass. Screenshots in `evidence/screenshots/` were regenerated from the new file. Geometry table is unchanged because the FAQ is collapsed by default.

## What was verified
- EN via header equals EN via footer, text identical, at 1440 and at 390. EN text is identical at both viewports.
- ID after returning through the header or the footer equals the first ID load, at both viewports.
- Dictionaries: 91 keys each, 0 missing, 0 orphan. Default HTML equals the ID dictionary.
- Em dash 0, en dash 0, `OPZSI` in visible text 0, images 0 (CSS `url()` is only the 13 font files).
- EN dump has 0 Indonesian words from the scan list. ID dump has 0 `discovery`, 0 `pilot batch`. The one `pilot` hit is inside "Copilot".
- Geometry: header 1440 x 79 and 390 x 133. Header CTA 162.97 x 49.92 (ID) and 201.38 x 49.92 (EN) at 1440, 138.86 x 47.44 (ID) and 173.3 x 47.44 (EN) at 390. All four language buttons are 52 x 44 in both languages at both viewports.
- Every link, button, and summary is at least 44px high at 1440, 900, 560, 390, and 360, in ID and EN. No horizontal overflow at any of them.
- Fonts painted: H1 and H2 Manrope ExtraBold, body Inter, mono labels JetBrains Mono, both viewports, from local files. No third-party request.
- Screenshots read as images at 1440 and 390 in both languages. No clipped text, no covered label, no overflow, the CTA is visible in the mobile header. Visible defects: the two arrow glyphs below.

## What was not verified
- `pos.opzsi.com`, `github.com/afahru/opzsi`, and the other external URLs: HTTP status not obtainable. The sandbox blocks direct HTTP (curl exit 7, tunnel 403). The only positive result is `git ls-remote https://github.com/afahru/opzsi.git HEAD`, which returned commit `6d771b4`. That proves the repo exists. It is not an HTTP 200 and says nothing about `pos.opzsi.com`.
- `github.com/opzsi` and `linkedin.com/company/opzsi` come from the repo's `index.html`. Not checked live.
- Real mouse hover and keyboard focus visuals were checked by computed style and a Tab press only, not by screenshot.

## Change report per section
- **Header:** Logo, nav links, and CTA are 44px or more. Added a skip link. Header holds ID/EN buttons at 52 x 44.
- **Hero:** Headings use balanced wrapping, so the locked H1 breaks as "Engineering systems. / Enabling outcomes." Note text raised to 14.5px. Copy otherwise unchanged and locked.
- **Credentials:** "13 tahun" no longer splits over two lines. 24px column gap on tablet and mobile. Text raised to 14.5px. Migration cell now states the sourced versions. Product cell says "sudah live", not "dipakai dalam produksi".
- **Services:** Stack row pinned to the bottom of each card. Copy moved to plain Indonesian where English terms were not needed. Intro sentence no longer promises a "starting environment" row. The "not done" block is shorter.
- **How We Work:** Titles and text align across the four steps (subgrid). Step names follow the brief. EN uses "Mapping and fixed scope".
- **Case study:** Status chip removed. Proof links are 44px targets, with the description on its own line. Rows align on baseline. The "Waktu" row and the closing "Kenapa ini penting" line are removed because no source backs them. User and goal lines no longer claim usage or "any device".
- **About:** First person, shorter. Removed the unsourced "no sales team" line and the repeated motto.
- **FAQ:** Padding fixed so two-line questions do not touch the rules. Heading to list spacing fixed. Copy tightened.
- **Contact:** Label and small link now use the same style as other sections. LinkedIn link is a 44px target.
- **Footer:** Links are 44px targets. On mobile the links stack in one column.
- **System-wide:** Section labels were grey and 16px inside `.sec-head` because of a CSS specificity clash. They are now one accent label style everywhere. Visible 2px accent focus ring for keyboard. Fonts self-hosted from `assets/fonts`, Google link removed.

## Open blockers
1. **Arrow glyphs U+2192 and U+2197 render as empty boxes.** In "2007 → 2019 / Online" and on every external-link arrow (9 places in total: 8 of U+2197, 1 of U+2192). Fontsource latin files lack both. Owner decides: plain text, a subset that includes them, or an arrow drawn in CSS. Not changed.
2. **CONTENT 9.5:** only two public proofs and the second is the same repo. The candidate PR 6659 in `pnp/sp-dev-fx-webparts` is not added, since the owner has not approved it. If added later it must say: PR open, not merged, no human review yet. No result numbers, client names, testimonials, or founder photo exist.
3. **Free call:** resolved. Owner said there is no free call, so the claim is removed (see above). Still open: whether "Tanpa komitmen" / "No commitment" on the hero note and step 1 is acceptable wording.
4. **Starting-environment row** exists only for migration and SharePoint Server administration. Intranet and Power Platform cards have no sourced start state, so none was invented.
5. **Link status** for `pos.opzsi.com` and the GitHub and LinkedIn URLs is not verified from this sandbox.
6. **POS scope list** was confirmed by Muse from the Opzsi POS README, not by opening the live app.
7. **Owner confirmation wanted:** "harga tetap" / "fixed price" / "angka tetap" (appears in How We Work step 2 and in the FAQ cost answer), unchanged in this round. Also the remark that the repo history of this site is public.
8. **Not deployed.** No Firebase action, no push, no PR.

## Estimated scores (mine, not Muse's)
| Dimension | Estimate | Reason and evidence |
| --- | ---: | --- |
| ART | 9.0 | Real fonts verified live, rhythm and alignment fixed, screenshots checked. Nine visible empty-box arrows (`font-arrow-*.png`) stop 9.5. |
| CONTENT | 8.5 | Same two proofs as v9, and one is the repo itself. Unsourced lines were removed, which raises honesty but not proof count. 9.5 needs owner decisions in blockers 2 and 3. |
| BAHASA | 9.0 | ID and EN complete in all sections, footer and architecture line included, with render and text evidence. Indonesian copy still keeps common loanwords (live, stack, tools, repo, commit, patch, backup, void, training). An Indonesian-speaker pass by Muse is needed before 9.5. |
| NON AI SLOP | 9.2 | 0 em and en dashes, performative lines removed, the unapproved free-call claim removed, comparisons and word scans re-run. Remaining risk: the fixed-price promise is not yet owner-confirmed. |
| STRUKTUR | 9.2 | Nav order correct, How We Work before Case Studies, one CTA label, all targets measured at 44px or more at five widths in both languages, language buttons 52 x 44. Not 9.5 because the mobile header is two rows (133px) and live link status is not proven. |

All five dimensions are at or above the 8.5 gate on my estimate. None is claimed at 9.5. Muse re-scores independently.
