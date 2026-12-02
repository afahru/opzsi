# Stage 1 audit, mockup v9 (no copy changed)

Branch: `polish/berkelas-v10`. Baseline saved at `bundle/baseline/mockup-opzsi-com.html`, copied from the text pasted in chat. Script: `bundle/audit.js`. Raw output: `bundle/evidence/stage1-audit-baseline.txt`.

## Dictionary
- ID keys 94, EN keys 94, distinct `data-i18n` used in HTML 94.
- Missing keys: 0. Orphan keys: 0.
- Hardcoded text without `data-i18n`, all acceptable (names, URLs, numbers, tool names, section numbers, `FAQ`, `ID`, `EN`, `© 2026`): none need a key. Exception to decide: the nav link `FAQ` and the `FAQ` section label are the same word in both languages, so they are fine.
- Em dash 0, en dash 0, `OPZSI` in visible text 0, images/svg/picture/css url() 0.
- English `discovery` / `pilot batch` in ID copy: 0. Indonesian words in EN copy: 0.
- British spelling candidates in EN: none real (`license` and `specialist` are valid American).

## Geometry, baseline v9 (file:// in headless Chromium)
| Item | 1440 w x h | 390 w x h |
| --- | --- | --- |
| header | 1440 x 79 | 390 x 114.6 |
| footer | 1440 x 243.9 | 390 x 459.5 |
| ID button (header and footer) | 52 x 44 | 52 x 44 |
| EN button (header and footer) | 53.3 x 44 | 52 x 44 |
| header CTA | 162.4 x 49.9 | 138.4 x 47.4 |
| horizontal scroll width | 1440 | 390 (no overflow) |

These are pre-polish numbers. They are not the final Stage 5 table.

## Findings that hold the score
1. Fonts are not verified and did not load in this sandbox. `document.fonts` shows zero loaded faces. Chromium CDP `CSS.getPlatformFontsForNode` reports Noto Sans for H1, body, and mono labels. `document.fonts.check()` returns true anyway, so it is not valid evidence. Cause: the sandbox network is `INTEGRATIONS_ONLY`, and the Google Fonts request fails with `ERR_TUNNEL_CONNECTION_FAILED`.
2. Touch targets under 44px with no min-height rule: nav links (about 37px), hero link "Lihat Bukti Kerja", `.logo` links, credential cell link, case-study proof links, contact LinkedIn link, footer links. `.btn` itself has no `min-height`; it reaches 44px only through padding and line-height.
3. No `:focus-visible` style anywhere. Only hover exists.
4. No `<meta name="description">`, no skip link, no CSP.
5. Third-party Google Fonts at runtime conflicts with "Security by Design" and "Performance" in the repo principles.
6. At 560px and below, the credential strip stays at 2 columns. `2007 → 2019 / Online` at 19px likely wraps or crowds. Needs a screenshot check in Stage 2.
7. `.case-tag` is a non-clickable chip with a border (brief says avoid non-clickable status chips). Candidate to restyle as plain mono text.
8. Copy lines to review in Stage 4 (not edited now): `case1_foot` ("Kenapa ini penting buat Anda: ..." is a performative opener), `case1_sub` ("bukan portofolio pinjaman"), `hero_lead`, mixed English in ID service copy (`patch validation`, `incident resolution`, `three-tier`, `governance`, `permission`, `monitoring`, `troubleshooting`), `case1_users` and `case1_scope` (users and payment methods need a check against pos.opzsi.com), `Gratis` and `harga tetap` promises in FAQ and process.
9. Footer links `linkedin.com/company/opzsi` and `github.com/opzsi` come from the repo's current `index.html` (lines 200 and 203), so they are inside the sources of truth.
10. The repo claim in `case1_proof2` holds, but the migration and administration details are in `index.html`, not in `README.md`. Wording should say "repo" and not "README".

## Verification limits in this sandbox (blockers for Stage 5)
- Live link status for pos.opzsi.com and github.com/afahru/opzsi: not checkable. `curl` returns no connection. I will not write HTTP 200 without a real response.
- Live font rendering from Google Fonts: not checkable here.
- No access to npm registry (403), so I cannot download font files either.
- Browser rendering, screenshots, `getBoundingClientRect`, language clicks, and text dumps all work through the headless browser using `file://`.
