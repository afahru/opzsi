# getBoundingClientRect table (CSS px)

Measured live in headless Chromium after real clicks. For the scrollWidth row the two numbers are scrollWidth and viewport width. For the interactive row they are the count and the list of offenders.

| Viewport | State | Element | Width | Height |
| --- | --- | --- | ---: | ---: |
| 1440 | EN (clicked via header) | header | 1440 | 79 |
| 1440 | EN (clicked via header) | footer | 1440 | 332.19 |
| 1440 | EN (clicked via header) | header CTA "Book a 30-Minute Call" | 201.38 | 49.92 |
| 1440 | EN (clicked via header) | header ID button | 52 | 44 |
| 1440 | EN (clicked via header) | header EN button (active) | 52 | 44 |
| 1440 | EN (clicked via header) | footer ID button | 52 | 44 |
| 1440 | EN (clicked via header) | footer EN button (active) | 52 | 44 |
| 1440 | EN (clicked via header) | scrollWidth vs viewport | 1440 | 1440 |
| 1440 | EN (clicked via header) | interactive elements; under 44px high or lang under 52px wide | 30 | [] |
| 1440 | ID (after return) | header | 1440 | 79 |
| 1440 | ID (after return) | footer | 1440 | 332.19 |
| 1440 | ID (after return) | header CTA "Diskusi 30 Menit" | 162.97 | 49.92 |
| 1440 | ID (after return) | header ID button (active) | 52 | 44 |
| 1440 | ID (after return) | header EN button | 52 | 44 |
| 1440 | ID (after return) | footer ID button (active) | 52 | 44 |
| 1440 | ID (after return) | footer EN button | 52 | 44 |
| 1440 | ID (after return) | scrollWidth vs viewport | 1440 | 1440 |
| 1440 | ID (after return) | interactive elements; under 44px high or lang under 52px wide | 30 | [] |
| 390 | EN (clicked via header) | header | 390 | 133 |
| 390 | EN (clicked via header) | footer | 390 | 546.41 |
| 390 | EN (clicked via header) | header CTA "Book a 30-Minute Call" | 173.3 | 47.44 |
| 390 | EN (clicked via header) | header ID button | 52 | 44 |
| 390 | EN (clicked via header) | header EN button (active) | 52 | 44 |
| 390 | EN (clicked via header) | footer ID button | 52 | 44 |
| 390 | EN (clicked via header) | footer EN button (active) | 52 | 44 |
| 390 | EN (clicked via header) | scrollWidth vs viewport | 390 | 390 |
| 390 | EN (clicked via header) | interactive elements; under 44px high or lang under 52px wide | 25 | [] |
| 390 | ID (after return) | header | 390 | 133 |
| 390 | ID (after return) | footer | 390 | 567.03 |
| 390 | ID (after return) | header CTA "Diskusi 30 Menit" | 138.86 | 47.44 |
| 390 | ID (after return) | header ID button (active) | 52 | 44 |
| 390 | ID (after return) | header EN button | 52 | 44 |
| 390 | ID (after return) | footer ID button (active) | 52 | 44 |
| 390 | ID (after return) | footer EN button | 52 | 44 |
| 390 | ID (after return) | scrollWidth vs viewport | 390 | 390 |

## Initial ID load at 390 (before any click)
header 390 x 133, footer 390 x 567.03, header CTA 138.86 x 47.44, lang buttons: header ID 52x44; header EN 52x44; footer ID 52x44; footer EN 52x44
