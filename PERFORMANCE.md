# Website performance

Compared with commit `12ae984` using production builds. The optimization targets a
first visit to the portfolio while preserving Astro's client-side transitions.

## Local measurements

| Metric | Baseline | Optimized |
| --- | ---: | ---: |
| Homepage first contentful paint | 1,152 ms | 192 ms |
| Homepage largest contentful paint | 1,152 ms | 192 ms |
| Homepage load event end | 1,160 ms | 1,094 ms |
| Homepage encoded bodies, including favicon | 16,728 B | 15,338 B |
| Home to Contact, click to Astro page load | 194 ms | 197 ms |
| Contact HTML, gzip | 5,910 B | 9,815 B |
| Portfolio project image | 55,433 B | 28,753 B |

These are local lab results. The browser took roughly a second to load external
resources in this setup. The paint improvement depends on that delay and may be
smaller on GitHub Pages. Paint also precedes router initialization. The small
navigation timing difference was within run-to-run variation.

## How to repeat the comparison

1. Use Node 24 and run `npm ci` and `npm run build` in separate checkouts.
   Serve each dist directory on the same loopback origin in turn, with gzip
   compression, directory indexes and a 600-second cache lifetime.
2. Run seven pairs in fresh headless Chromium contexts, alternating which
   build runs first. These runs used Helium, a 390 × 844 viewport, dark mode,
   4× CPU slowdown, 80 ms latency and 200,000 B/s downstream, 100,000 B/s upstream.
3. Use the Paint Timing API and a buffered largest-contentful-paint observer.
   Sample 250 ms after load. Sum encodedBodySize for the navigation and resource
   entries. Click Get In Touch and measure until the next astro:page-load event
   in the same context. Compare medians.
4. Check mobile menu opening, Escape, theme switching after navigation,
   desktop active links and the project image's decoded dimensions.

## Tradeoffs

Deferring the menu module and scoping Markdown styles alone reduced bytes but
didn't improve median paint. Inlining CSS removed a blocking request. It also
adds about 4 KB of compressed HTML per subsequent page because the common
stylesheet can no longer be cached separately. Recheck this choice if the
stylesheet grows or visitors typically browse many pages.

The AVIF is a local snapshot of the public GitHub avatar at
[weialbert.png](https://github.com/weialbert.png), encoded at quality 50 and
460 × 460. Replace it manually when the project illustration should change.
