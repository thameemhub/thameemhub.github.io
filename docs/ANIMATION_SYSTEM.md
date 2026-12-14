# Portfolio motion

The cover introduces the name and discipline in staggered lines. The original transparent WebP portrait rises into view through a diagonal mask. A red silhouette uses the photo's alpha channel. Pointer position offsets the subject, lighting and web by different amounts. Darkroom reveals the screen-printed background and adds edge separation. A button exposes the same state to touch and keyboard users.

The shared router in src/motion.ts tracks history entries and saved scroll positions. Native view transitions coordinate an 880 millisecond slide, navigation thread and direction-aware red slash. Project artwork and its detail page share a transition name so opening and closing animate between their actual bounds. GSAP handles section entrances and provides a fallback where view transitions are unavailable.

The full-screen contents menu uses a top-down mask and retracts upwards. Section entrances take 700 milliseconds, with an 80 millisecond heading stagger. Reduced-motion visitors get immediate changes. Pointer-driven effects require a fine hover-capable pointer, and breathing motion runs only while the portrait is visible.
