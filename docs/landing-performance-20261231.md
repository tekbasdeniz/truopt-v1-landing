# Landing page performance audit — 2026-12-31

Baseline: production main commit `2dab065b480717d180f2ef1b26f84658c2259007`.

## Scope and verification
- Existing visual design, text, layout, colors, links, native video controls, language routing and tracking configuration are preserved. The existing decorative particle counts, shapes and animation timings are preserved with deterministic CSS-driven particles and offscreen pausing. Above-fold content is rendered visible immediately instead of waiting for its entrance fade.
- Use LazyMotion's basic DOM feature bundle; prevent speculative navigational prefetches during initial loading. Navigation targets and click behavior remain unchanged (a first click may fetch its route rather than use prefetched data).
- The demo is 1080p60 H.264 with the original AAC stream, duration 78.785011 seconds, compressed with x264 CRF 30 and faststart. 21,388,867 → 10,622,864 bytes (-50.3%). Audio stream SHA-256 is unchanged. Three two-second image samples at 5, 30 and 60 seconds have SSIM 0.997148, 0.996373 and 0.996743. The compression is lossy but these samples show very high similarity; not a pixel-identical re-encode.
- Native demo preload is initially none; metadata is requested on approach (250px intersection margin). Native controls and direct playback remain available. Explicit player dimensions reserve the original 16:9 ratio.
- Paddle loads only on pricing, initializes on SDK readiness and requests currency-specific previews. GTM and Google Ads IDs, event handling and timing were left unchanged.

## Controlled production-build browser comparison
Local Next.js production servers; same Chromium automation environment and route, cold browser contexts (cache disabled), three runs per device; desktop 1365x900, 10 Mbps, 40 ms latency, 1x CPU; mobile 390x844, 4 Mbps, 150 ms latency, 4x CPU. Capture initial requests during DOMContentLoaded plus 6.5 seconds. Third-party scripts were intercepted with empty responses except Paddle's controlled PricePreview stub to avoid real advertising/payment telemetry. CDP transfer accounting uses encoded bytes where available and data length otherwise. Medians are indicative lab measurements, not production web-vitals or Lighthouse scores. No production deployment occurred. CPU contention and animation/paint timing can cause run-to-run variation. Initial-load candidate captures used the same code and a 12.95 MB intermediate video before final recompression; no candidate video bytes were requested in the measurement window, so the recompression does not alter that comparison. The final video separately passes stream and visual-sample checks.

| Metric | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---:|---:|---:|---:|
| LCP (ms) | 3552 | 568 | 2796 | 1000 |
| FCP (ms) | 252 | 568 | 812 | 1000 |
| Document load event (ms) | 748 | 465 | 1777 | 1774 |
| Initial demo transfer (bytes) | 7,532,166 | 0 | 3,556,818 | 0 |
| Next static JS bytes | 1,423,793 | 1,038,968 | 1,071,315 | 1,038,968 |
| JS request count | 17 | 13 | 12 | 13 |
| CLS | 0.00019 | 0.00019 | 0 | 0 |

Largest meaningful content appears sooner, and initial video transfer disappears. FCP increased in this sample (the old page could paint the header while hiding the main heading); mobile complete-load and long-task improvements were not established. Run-to-run variation was substantial, so repeat Lighthouse/field measurements against a Vercel preview before merge.

## Checks
- Production build (31 static page results) and TypeScript check passed.
- 45 Vitest tests passed, including three new landing performance regressions.
- Desktop/mobile screenshot pairs visually compared; logo, headings, text, CTAs, colors and spacing matched; decorative particles naturally differ by phase/position.
- Local browser: no page errors on home, EN and TR routes load, near-viewport video metadata and playback work, mocked Paddle US/TR price preview works. Third-party Google tracking code and conversion logic unchanged; existing analytics tests pass. No real Paddle transactions or live conversion events were performed.
