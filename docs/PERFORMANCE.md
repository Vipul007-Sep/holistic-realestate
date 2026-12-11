# Performance plan

Targets from the brief: **LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.**
These are targets. **None has been measured yet.** Measurement happens in Milestone 5 on real phones and throttled networks.

## Already in place (Milestone 1)

- Pages are pre-built (static), so there is little work at request time.
- Fonts are self-hosted and only the Latin subsets load, with `font-display: swap`.
- Mobile menu uses `<details>`, so it adds no JavaScript.
- The logo uses `next/image` with fixed width and height to avoid layout shift. The first image on a page can be marked `priority`.
- No animation libraries. Motion respects "reduce motion".

## Plan

| Topic | Approach |
|---|---|
| Images | Keep originals. Serve resized AVIF/WebP through `next/image`. Lazy-load below the fold. Always set dimensions or aspect ratio. Hero image gets `priority`. |
| Image CDN | Start with Next.js built-in optimisation. Revisit only if the hosting plan limits it (see COST_ESTIMATE). |
| Video | Keep 4K masters offline. Publish a 1080p and a 720p version. Show a poster image first and load the video only on tap. Never autoplay several videos. Adaptive streaming only if free-tier-friendly; otherwise a link to a hosted video. |
| Data | Paginate project lists. Index search columns. Select only needed columns. |
| Caching | Cache published project pages and refresh them when an admin publishes. |
| JavaScript | Server components by default. Client components only for filters, gallery and forms. Import icons one by one. |
| Testing | Lighthouse and WebPageTest on mid-range Android, 4G and slow 3G profiles. Record results in this file. |

## Results log

| Date | Page | Device and network | LCP | INP | CLS |
|---|---|---|---|---|---|
| Not measured yet | | | | | |
