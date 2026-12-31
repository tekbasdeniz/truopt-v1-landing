# Landing performance phase 2 — 2026-12-31

Baseline: production main at `23969aa64a1738c637a832b7d4d1dffd29e30ec6` (merged PR #108). This branch does not promote itself to production.

## Scope

- Render Hero, Problem, How It Works, Security and Final CTA as server components; keep copy, colors, responsive layouts, assets, links and section order.
- Replace landing-only Framer Motion decorative loops and scroll reveals with CSS and a shared IntersectionObserver controller. Preserve particle count, geometry and approximate animation timing; animation phase/easing can differ. Reserve the final height of the vertical connector to avoid layout shifts, rather than increasing document height as it animates.
- Stop offscreen/hidden-tab decorative animations, preserve reduced-motion behavior and no-JS content visibility.
- Keep FAQ single-open behavior; CSS expansion and accessible expanded/hidden state.
- Keep existing demo video and native controls; no download on initial load, metadata preload only close to viewport. Cache-Control for demo MP4: browser max-age 300 seconds, shared max-age 86400 seconds.
- Prioritize existing logo; scope toast client code to waitlist. Keep existing next/font and analytics, conversion and checkout scripts unchanged.

## Controlled local production-build comparison

Chromium, fresh cache-disabled contexts, three interleaved repetitions per variant/device, median reported. Desktop 1365×900, 10 Mbps / 40 ms / 1× CPU; mobile 390×844, 4 Mbps / 150 ms / 4× CPU. Observe up to five seconds after DOMContentLoaded. External analytics and Paddle network requests stubbed; not Lighthouse, production or field data. JS and HTML sizes are CDP data events (encoded length when available, otherwise data length), not guaranteed compressed wire sizes. Long-task metric is summed duration of tasks >=50 ms, not Lighthouse TBT.

| Metric | Baseline | Candidate |
|---|---:|---:|
| Desktop LCP / FCP | 312 ms | 352 ms |
| Desktop load event | 384.4 ms | 340.1 ms |
| Mobile LCP / FCP | 1,272 ms | 1,064 ms |
| Mobile load event | 2,195.8 ms | 2,037.6 ms |
| Mobile total long-task duration | 1,586 ms | 788 ms |
| Initial JS | 1,038,968 B | 838,212 B |
| Initial HTML | 117,639 B | 217,659 B |
| Initial HTML + JS | 1,156,607 B | 1,055,871 B |
| Initial JS requests | 13 | 11 |
| Initial video requests | 0 | 0 |
| Mobile CLS | 0 | 0 |
| Desktop CLS | 0.000193 | 0 |

JS -19.3%, mobile LCP -16.4%, mobile long-task time -50.3%, aggregate measured HTML+JS -8.7%. SSR grows HTML; desktop LCP median increased 40 ms in this small sample. No uncaught page errors or horizontal overflow in measured runs. Initial desktop/mobile h1 dimensions and position, links and screenshots compared. Real CDN and third-party script effects require production or preview validation.

## Automated verification

- `npm test`: 47/47 tests, including SSR visibility and FAQ accordion checks.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- Local production server returns configured video cache header.
- ESLint on changed tracked files reports four pre-existing explicit-any errors in header/layout (unchanged lines); CSS is ignored by configured ESLint. No new lint errors in changed code.
- Desktop Chromium smoke: FAQ toggle and single-open state, actual muted demo playback (1920px video), TR locale, US/TR pricing-country initialization with mocked provider. Before/after sections visually compared.
