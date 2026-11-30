# Testing and performance

The final production build was checked on Windows on 30 November 2026. Tests used local loopback servers. The Vite preview exercised original document downloads. A separate plain static server exercised the actual public-release behavior of `dist/`.

## Build and browser checks

| Check | Observed result |
| --- | --- |
| Installation and package lock | npm installed the dependencies. The repository includes a lockfile for `npm ci`. |
| Static analysis | ESLint passed. Strict TypeScript compilation passed. |
| Production output | The Vite build, React HTML pre-render and metadata generation completed successfully. All four projects and the manuscript status appear in the built HTML. |
| Desktop | Playwright exercised Chromium at 1440 × 900. The main heading, anchor targets, progress navigation and four project panels were present. No uncaught errors or console errors were recorded in the desktop interaction run. |
| Mobile and tablet | The 390 × 844 touch viewport passed menu, project navigation and modal checks. Width checks at 320px, 390px, 768px and 1440px found no document-level horizontal overflow. |
| Intro and fallback | The timed intro finished automatically, Skip intro worked, and reload in the same session bypassed the intro. Reduced-motion mode bypassed it immediately. With WebGL disabled at the canvas API, the SVG web and portfolio remained available. |
| Case studies | All four dialogs opened and closed. Each showed the contribution section. Architecture playback reached the fifth stage for every project. Selecting 10 shots updated the bottle-inspection demonstration. |
| Keyboard and controls | Escape dismissed the case studies. Focusing the computer-vision node exposed Detectron2. Opening the education disclosure revealed the degree record. Mobile menu selection closed navigation. |
| Local PDF downloads | Both download controls produced PDFs. SHA-256 comparison matched each HTTP response to its corresponding workspace original byte for byte. |
| Static release | Both document controls produced email links. Both original PDF paths returned HTTP 404. The build contains no PDFs or source maps. |
| Public metadata | Confirmed the sharing image, favicon, Person schema and robots file. A disposable build-metadata check with a reserved example domain verified the canonical, absolute sharing-image URL and a parseable sitemap. |
| Asset and copy checks | Scanned public text assets for the prohibited franchise names and local Windows paths. The scan found none. |
| External links | The GitHub profile, four repositories and primary research notebook each returned HTTP 206 for a range request. The official patent journal returned HTTP 200. LinkedIn returned HTTP 999 to the automated profile request. The professional profile URL is corroborated by the owner's documents and GitHub profile. |

## Measured mobile performance

Lighthouse 12.8.2 audited the static release through local Chrome with mobile simulation and GPU acceleration disabled. The server served uncompressed files. The final run reported a slower-than-expected host CPU. These measurements describe the tested environment.

| Lighthouse category | Score |
| --- | ---: |
| Performance | 79 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

| Metric | Result |
| --- | ---: |
| First Contentful Paint | 3.2 s |
| Largest Contentful Paint | 3.6 s |
| Total Blocking Time | 260 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 3.2 s |
| Total transferred | 447 KiB |

The first mobile audit measured 41 for performance, 3,290 ms of blocking time and 834 KiB transferred. Refinements included pre-rendered professional content, early responsive portrait loading, three grouped SVG paths on phones, a tiled grain texture and deferred layout of lower sections. The desktop WebGL renderer remains a separate dynamic chunk of approximately 119 kB gzipped.

Lighthouse scores describe one lab run. Physical Android/iOS devices, Safari/VoiceOver, public hosting, field Core Web Vitals and sustained hardware frame rates were outside the measured coverage. The project claims no real-device frame-rate guarantee. The published-domain document flow must be checked when public assets and a host are selected.

## Reproduce

Run `npm run lint` and `npm run build`. Start `npm run preview -- --port 4173`, then run `python tests/check_portfolio.py` with Playwright Chromium installed. For public-release checks, serve only `dist/` from a plain static server. The README includes installation and deployment instructions.

[Desktop hero](screenshots/desktop.png) · [Mobile hero](screenshots/mobile.png) · [Selected work](screenshots/selected-work.png)
