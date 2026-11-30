# Animation system

## Opening sequence

A fresh session opens from black into a crimson web. A geometric spider emblem appears, the camera advances through strands at different depths, and a monogram leads into a staggered character reveal of the owner’s name. The academic discipline follows. The overlay dissolves after approximately 3.65 seconds, revealing the portrait through a diagonal mask.

Skip intro and Escape dismiss the overlay. Session storage suppresses repeat playback. A direct section link, a reduced-motion preference or unavailable session storage takes the visitor straight to the content. The intro has its own timer and can finish independently of graphics initialization. It plays silently.

## Scene and portrait

Original seeded radial geometry supplies irregular web rings, struts and diagonal connections. The Three.js renderer uses geometry buffers for lines and nodes, a perspective camera and a small set of traveling pulses. The introduction uses concentric geometry for forward travel. The hero uses multiple off-center webs, fine registration rings and a matte crimson background.

The portrait retains the original face and clothes. Background removal uses a matte applied to the actual photographic pixels. Independent placement, rim lighting, gentle floating, pointer-driven perspective and scroll displacement create depth without deforming the face. A narrow viewport recomposes the image alongside the short introduction.

## Reading and navigation

As the portrait appears, a lit arc settles onto its outer ring. Scrolling rotates the arc toward a crimson strand at the top of About Me. The strand draws across the section, then each headline line, biography paragraph and closing quotation enters once as it reaches the viewport. Reduced-motion mode displays the final composition immediately.

| Interaction | Behavior |
| --- | --- |
| Page position | A vertical red strand follows document progress. Navigation updates its active section as the visitor scrolls. |
| Headings | Section entry extends the rule and reveals the heading through a clipped mask. |
| Skill network | Hovering, focusing or selecting a node highlights its connections and reveals verified tools and project associations. Small displays use labeled buttons. |
| Selected projects | Wide, sufficiently tall screens pin the stage and move between four adjacent panels on native scroll. Indexed buttons and previous/next controls offer direct access. Short displays, narrow screens and reduced-motion mode use a compact carousel. Touch users can also swipe horizontally. |
| Case studies | Native modal dialogs contain focus, close with Escape and return focus to their originating control. The architecture view supports individual stage selection and a timed sequence. |
| Project demonstrations | Safe sample URLs, synthetic telemetry, abstract speech animation and bottle schematics illustrate how each system works. Few-shot controls expose the notebook’s four support sizes. |
| Cursor | Fine mouse pointers gain a small spider emblem, short dissipating strands, hover feedback and a click pulse. Primary controls move a few pixels toward the pointer. Text, dialogs, forms and touch interaction preserve native behavior. |
| Research and experience | A sequential light accent traces the experimental stages while the research section is visible. A vertical strand connects the dated internship entries. |

## Motion and rendering budget

The 3D renderer is dynamically imported. Its pixel ratio is capped at 1.5. Phones up to 760px wide use a lightweight three-path SVG web and a compositor-driven perspective fly-through. Wider viewports use the WebGL scene. An intersection observer and page-visibility events suspend offscreen or hidden WebGL rendering. Cleanup cancels animation frames and disposes observers, geometries, materials and the renderer.

Reduced-motion mode uses a static web, disables the intro, curtain effects, magnetic interaction and pinned transitions, and preserves access to every section and case study. An SVG scene also supports devices where WebGL initialization or the renderer import fails.
