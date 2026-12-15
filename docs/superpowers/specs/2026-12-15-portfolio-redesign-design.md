# Portfolio redesign — shassanahmed.space

Approved 2026-12-15 ("Fix layout + add motion").

## Intent
Recruiters hiring for GRC, IT risk and cloud security roles should reach the best work, the experience and the contact details faster, and the site should feel more alive and crafted than it does now.

## Problems found on the live site
- Page is ~20,600px tall; the projects section is ~13,800px of it. The same work appears twice: a 31-slide carousel plus 23 full-size stacked case cards.
- Project filters only cover assurance / cloud / governance / practice. Projects tagged `engineering` or `security` (Identity & Asset Intelligence, Compliance-as-Code, Deepfake fraud prevention) vanish under every filter except "All".
- Carousel titles render in Georgia serif (`.project-slide h2` in portfolio-navy.css beats the Space Grotesk heading rule); everything else is sans.
- Hero illustration and project previews are static.
- Experience is an undifferentiated wall of bullets; contact is a plain list.

## Goals
1. Hero: a HyperFrames-rendered loop (broadcast waveform → steadies → locks into the shield) replaces the static SVG on capable devices. Static SVG stays as fallback, for reduced-motion users, and as poster.
2. Projects: carousel becomes a **Featured** showcase of 6 projects, each with a short HyperFrames preview clip. The 23 stacked cards become a compact filterable grid of tiles (cover, title, one line, up to 3 tags) that expand in place to show the case question, proof, implementation points and links.
3. Filters are generated from the categories actually in the data, so no project is ever orphaned.
4. Canva cover images for projects that have no image today, plus a 1200×630 social share (Open Graph) image.
5. Experience: timeline showing the first 3 points per role, with "Show all N" to expand.
6. Contact: closing panel with a clear call to action, copy-email button, LinkedIn and resume buttons.
7. One heading font (Space Grotesk) everywhere; quick, subtle scroll reveals.

## Non-goals
- Rewriting copy, project subpages, cyber-labs or the /presentation page (it must keep working with all 31 slides).
- Rewriting the layered legacy CSS. New styles go in one new stylesheet loaded last.
- Committing, pushing or deploying. The owner decides when to publish.

## Anti-goals
- Heavy pages: hero video ≤ ~1.5 MB, each preview clip ≤ ~600 KB, lazy-loaded, muted, `playsinline`.
- Motion for people who asked for none: `prefers-reduced-motion` shows static images only.
- Losing accessibility: keyboard-operable tiles and carousel, visible focus, 44px targets, alt text.

## Approaches considered
- **HyperFrames vs Remotion:** both render video from code. HyperFrames chosen because compositions are plain HTML, which matches this static HTML site; Remotion would add a React project for the same output. (Owner's pick from the proposal.)
- **Video vs pure CSS/SVG animation for the hero:** CSS animation is lighter, but the owner asked for rendered motion; the video is used with the SVG as fallback.
- **Layout:** keep both carousel and full list (rejected: the length problem stays) vs featured carousel + compact grid (chosen).

## Decided how
- Static site stays plain HTML/CSS/JS. New files: `redesign.css`, `redesign.js`, `media/` (videos, posters, covers).
- Featured six (builder's call, editable in one array): Identity & Asset Intelligence, AWS Compliance-as-Code Pipeline, SOC 2 Audit Evidence Tracker, Responsible AI Governance, Cloud Assurance Lab, Third-Party Risk Assessment.
- The homepage carousel reads a `data-featured` list; /presentation keeps all slides.

## Left to the builder
Exact easing, clip timing and colours within the existing navy/blue palette; tile layout breakpoints; Canva visual style, kept consistent with the site palette (#0b1424 background, #82b5ff accent).
