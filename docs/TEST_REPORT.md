# Portfolio verification

The React entry in src/main.tsx renders App.tsx in development and hydrates its pre-rendered HTML in the Pages release. Changes were made in the GitHub Pages source repository.

## Browser checks

The Vite development server and a separate static server serving the production build were exercised in Chromium on Windows. The visual review covered the cover, biography, expertise selector, project carousel, four project detail pages, research, experience, professional documents, contact and full-screen menu. The desktop screenshots compare the former and current cover.

The browser acceptance suite exercised keyboard focus, reduced motion, mobile menu selection, project switching, all four simulations, PDF downloads and the education archive. Interactive checks covered pointer depth, Darkroom masking, scroll movement, the red navigation stroke, and browser Back and Forward. Production type checking, bundling and lint passed.

## Performance

The final build produced a 92.79 kB gzipped JavaScript bundle and 6.79 kB gzipped stylesheet. A cold local load at widths of 320, 390, 768 and 1440 pixels measured cumulative layout shift below 0.04 at each width. The title typefaces are preloaded so the name occupies one line during font loading. Browser emulation was used for tablet and phone sizes.
