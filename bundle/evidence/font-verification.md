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

## Arrow glyphs (resolved by owner decision, CSS arrows)
Before: U+2192 and U+2197 rendered as empty boxes in all three fonts (`font-arrow-2192.png`, `font-arrow-2197.png` are the "before" proof). Fix: the characters are removed from the page and replaced by small arrows drawn in CSS (`.ar`, `.ar-r`), colour #6D8CFF, sized in em so they follow the text size. No image, no emoji, no new font.
After: 10 CSS arrows (9 external-link arrows, 1 in "2007 to 2019 / Online"). None is zero-width. Platform-font report for the credential line shows only Manrope. Baseline check: every external-link arrow sits on the text baseline (bottom edge minus baseline = 0px). The inline arrow is centred 0.31em above the baseline. Same numbers at 1440 and 390, ID and EN. Screenshots at 2x: `screenshots/arrow-2x-*.png`.

## Re-run on the final file (ID mode, both viewports; repeated after the four owner decisions)
Platform font painted, 1440 and 390 identical:
- H1 and H2: Manrope ExtraBold (custom file)
- Body (hero lead, service text): Inter (custom file); buttons: Inter SemiBold
- Mono labels and capability list: JetBrains Mono; language buttons: JetBrains Mono Medium
Loaded faces: Inter 400/500/600, Manrope 700/800, JetBrains Mono 400/500/600. Requests outside file origin: 0.

## Touch target lock, ID and EN, all five widths (every a, button, summary)
id-1440: 30 checked, 0 under. id-900, id-560, id-390, id-360: 25 checked, 0 under. Same for en-1440, en-900, en-560, en-390, en-360. Horizontal scroll width equals viewport in all ten runs. Language buttons are 52 x 44 everywhere.
