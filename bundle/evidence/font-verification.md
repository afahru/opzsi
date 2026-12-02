# Font verification (final config: local @font-face, no Google link)

Method: headless Chromium, `file://` page, viewports 1440 and 390. Evidence is the load status of each face, `document.fonts.check` after `document.fonts.load`, and the CDP platform-font report (`CSS.getPlatformFontsForNode`), which names the font file actually used to paint.

## Files (see font-files-verification.txt)
13 woff2 files, all start with magic `wOF2`. Sizes match the list from Muse byte for byte. Source: Fontsource `font-files` repo, commit 5a72889057f592bb0659629e38337359f94d53b2, fetched through git (HTTPS to github.com works in the sandbox). License OFL.

## Delivery route results (font-fetch-results.txt)
- jsDelivr `curl`, 13 of 13 URLs: failed, `CONNECT tunnel failed, response 403`, HTTP 000.
- `git ls-remote github.com/google/fonts`: OK. `git clone rsms/inter`: OK. Sparse clone google/fonts: OK (TTF only, not used). Sparse clone fontsource/font-files: OK, used.
- Composer upload: files never reached the filesystem.

## Results, both 1440 and 390
| Element | Computed family | Platform font painted | Custom file |
| --- | --- | --- | --- |
| H1 | Manrope 800 | Manrope (ExtraBold) | yes |
| Body (hero lead, service text, button) | Inter 400/600 | Inter | yes |
| Mono label (section label, capabilities, language buttons) | JetBrains Mono 400/500 | JetBrains Mono | yes |

`document.fonts.check` after load: true for Inter 400/500/600, Manrope 600/700/800, JetBrains Mono 400/500. Loaded faces: Inter 400/500/600, Manrope 600/700/800, JetBrains Mono 400/500/600. Faces not used on the page (Inter 700, Manrope 400/500, JetBrains Mono 700) stay unloaded, which is expected.
Requests that left the file origin: 0. No third-party font request.

## Arrow glyphs (open issue, owner decision pending)
U+2192 in "2007 → 2019 / Online" and U+2197 on external links render as an empty box. Evidence: `font-arrow-2192.png`, `font-arrow-2197.png`, and canvas `measureText` widths for both glyphs equal the missing-glyph width in Manrope, Inter, and JetBrains Mono. The Fontsource latin subset does not contain either glyph. Text was not changed.

Options for the owner: (a) replace the glyphs with plain text, (b) add a subset that includes U+2192 and U+2197, (c) draw the arrow with CSS. None applied.

## Re-run on the final Stage 3 file (ID mode, both viewports)
Platform font painted, 1440 and 390 identical:
- H1 and H2: Manrope ExtraBold (custom file)
- Body (hero lead, service text): Inter (custom file); buttons: Inter SemiBold
- Mono labels and capability list: JetBrains Mono; language buttons: JetBrains Mono Medium
Loaded faces: Inter 400/500/600, Manrope 700/800, JetBrains Mono 400/500/600. Requests outside file origin: 0.

## Touch target lock, ID and EN, all five widths (every a, button, summary)
id-1440: 30 checked, 0 under. id-900, id-560, id-390, id-360: 25 checked, 0 under. Same for en-1440, en-900, en-560, en-390, en-360. Horizontal scroll width equals viewport in all ten runs. Language buttons are 52 x 44 everywhere.
