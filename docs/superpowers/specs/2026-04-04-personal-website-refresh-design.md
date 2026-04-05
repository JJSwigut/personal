# Personal Website Refresh Design

Date: 2026-04-04
Project: `jjswigut.com`
Status: Approved in conversation, pending final spec review by user

## 1. Summary

`jjswigut.com` will be rebuilt as an atmospheric editorial personal site: a crafted internet home with cinematic composition, restrained motion, premium tactile surfaces, and enough eccentricity to avoid template energy.

The site is not primarily a hiring funnel or a content engine. It should feel like an authored front door to Josh Swigut's work, taste, experiments, and online presence. The design should stand out, but never feel assembled from common portfolio tropes, default type stacks, or generic rounded-card SaaS patterns.

The site will be mostly evergreen in v1. It should support growth into writing, experiments, and richer project storytelling later without requiring a full architectural rewrite.

## 2. Goals

- Create a memorable personal site that feels premium, tactile, deliberate, and visually distinctive.
- Establish a strong home for selected work, especially mobile and product work.
- Leave room for experiments, dApps, personal tools, and future writing.
- Keep the main site human-readable and curated even as API capabilities expand.
- Separate the public-facing personal site from the API platform cleanly by subdomain.
- Make future content updates easy without introducing unnecessary CMS complexity in v1.

## 3. Non-Goals

- Building a full CMS in v1.
- Launching a heavily active blog from day one.
- Making the homepage a dense developer portal.
- Treating all past projects as equally important.
- Preserving the current Kobweb/Compose implementation for its own sake.

## 4. Product Positioning

The site should function as a personal internet home first.

That means:

- The homepage is the main event.
- The site should communicate taste and point of view, not just resume facts.
- Navigation should lead to a small set of durable destinations.
- Work should be curated and weighted toward the strongest mobile/product material.
- Experiments and APIs should broaden the picture without making the main site feel fragmented or overly technical.

## 5. Information Architecture

### Primary routes

- `Home`
- `Work`
- `About`
- `Experiments`
- `Writings`
- `API`

### Route intent

#### Home

An art-directed landing page that introduces Josh, establishes the visual language, highlights selected work, communicates point of view, and points into the rest of the site.

#### Work

A curated selection of major projects, weighted toward mobile and product work. This section should communicate both execution and judgment.

#### About

A concise personal page focused on background, working style, interests, and perspective. It should feel authored, not biographical in excess.

#### Experiments

A place for side projects, personal tools, dApps, prototypes, and technically interesting work that may not belong in the main work narrative.

#### Writings

A lightweight writing area present in v1, even if sparsely populated. It should be structurally ready to grow into a fuller blog later.

#### API

A curated, human-readable overview of what exists on `api.jjswigut.com`, why it exists, and where to go for deeper technical documentation.

## 6. Homepage Design

The homepage should have five major sections.

### 6.1 Hero

The hero is a full-screen cinematic composition with:

- Josh's name
- a short descriptor or positioning statement
- a concise expression of point of view
- one clear call to action into selected work

This section carries the most visual drama on the site. It should use layered composition, strong type, and a tactile atmosphere rather than relying on novelty effects.

### 6.2 Selected Work

This section should feature 3-5 projects, presented as authored entries rather than generic cards. Each entry should include:

- project title
- short framing sentence
- role or context
- strong visual or visual treatment
- a path into the project page

### 6.3 About / Point of View

This is a short editorial section that explains how Josh thinks about building products, software, interfaces, or technology. It should make the site feel personal and specific.

### 6.4 Experiments / Internet Home

This section signals breadth: tools, dApps, prototypes, APIs, side projects, and curiosities. It should feel lighter and more exploratory than the work section.

### 6.5 Closing / Contact

The footer should feel like a closing note, not a utility dump. Contact, social links, and next-step links should be present but intentionally composed.

## 7. Content Strategy

### Work

The site should not present every historical project with equal weight. Curation is a feature.

The `Work` area should focus primarily on mobile and product work because that is the strongest existing body of material. Personal tools, dApps, and experimental builds should be present, but should not be forced into equal prominence before the content supports that.

### Case studies

Project pages should be concise case studies, not screenshot galleries or corporate postmortems. Each project should show enough narrative to communicate decisions, taste, role, and outcomes.

### Writings

The writing area should exist from v1 but remain lightweight. The site should not pretend to be an active publication until the content actually exists.

### API presence

The main site's `API` page should explain the purpose of the APIs and point users to documentation one click deeper. The first layer should remain readable for humans, not only developers.

## 8. Visual Direction

The chosen visual direction is `Atmospheric Editorial`.

This direction combines:

- the warmth, premium feel, and tactile surface quality of the `Analog Luxe` direction
- a small amount of the eccentricity of the `Editorial Oddity` direction
- cinematic composition and motion restraint from the earlier approved visual direction

### Visual characteristics

- warm, tactile base palette
- premium gradients and surfaces
- strong editorial spacing
- uncommon but highly legible typography
- deliberate asymmetry
- occasional unexpected framing or proportion
- minimal reliance on generic rounded rectangles and common UI-kit shapes

The site must stand out, but it should do so through composition, pacing, and craft rather than gimmick density.

## 9. Motion System

Motion should be expressive but disciplined.

### Rules

- One marquee hero entrance sequence.
- One coherent scroll-reveal language used throughout the site.
- One or two standout interactions total.
- No constant decorative looping animation.
- Motion should function like pacing and editing, not wallpaper.

### Success criteria

- The site remains visually compelling when motion is disabled.
- Animated moments feel custom and authored.
- Sections breathe; not every element moves.
- The motion system reinforces the premium editorial tone.
- Reduced-motion behavior remains intentional rather than looking broken or unfinished.

## 10. Content Model

V1 content should be stored in structured local content files.

### Core collections

- `projects`
- `experiments`
- `writings`
- `site` or `settings`

### Design requirements for content

- Content entries should be typed and schema-validated.
- The structure should support future editorial tooling.
- Adding a new project, experiment, or writing entry should be simple and predictable.

## 11. Technical Architecture

### Stack

- Frontend framework: `Astro`
- Hosting for main site: `Cloudflare Pages`
- DNS: `Cloudflare`
- API hosting: `Railway`
- Main API domain: `api.jjswigut.com`

### Why this stack

Astro is a strong fit for a mostly evergreen, highly crafted personal site. It keeps the public site fast and lean while still allowing selective interactive islands where motion or richer interaction matters.

Cloudflare Pages is a good fit for the main frontend deployment and pairs naturally with Cloudflare DNS for domain management.

Railway already hosts the user's x402 endpoints and is a good home for experimental APIs, tools, and service-style backends.

### Domain structure

- `jjswigut.com` -> main frontend
- `www.jjswigut.com` -> redirect to canonical primary host
- `api.jjswigut.com` -> Railway-hosted API surface

Optional future additions:

- `docs.jjswigut.com`
- deeper docs hosted behind the API page or on a separate subdomain

## 12. Animation and Interactivity Implementation

The frontend should prefer lightweight, intentional interactivity.

### Recommended tooling

- `Motion` for most animation work
- optional selective use of `GSAP` for one marquee scroll-based sequence only if needed

### Constraints

- Do not build the site around heavy client-side animation infrastructure.
- Use islands only where interactivity meaningfully improves the experience.
- Preserve good performance on mobile and lower-powered devices.
- Preserve accessibility, especially around motion sensitivity, contrast, focus states, and readability.

## 13. Content Management Strategy

V1 should not ship with a full CMS.

### Recommended approach

- Use Astro content collections in the repo from day one.
- Structure fields cleanly so later migration or layering is easy.
- Keep the door open for `Keystatic` later if content editing friction becomes real.

This provides a low-complexity, low-risk way to ship the site while still supporting future editing improvements.

## 14. Data Flow

### Main site

The main site reads structured local content for pages such as work, experiments, writings, and site settings. Static pages and curated content should build directly from those collections.

### API

The API layer remains operationally separate on `api.jjswigut.com`. The main site may link to or describe those APIs, but should not require tight runtime coupling to render core public pages.

### Future flexibility

This split allows:

- the personal site to stay fast and stable
- the API platform to evolve independently
- experiments to bridge both worlds without forcing architectural coupling

## 15. Error Handling and Operational Considerations

### Frontend

- Route-level 404 and fallback handling should be intentional and on-brand.
- Missing content should fail clearly during build where possible.
- The site should degrade gracefully if JavaScript is limited.

### API references

- The main site should never hard-fail if deeper API docs or endpoints are temporarily unavailable.
- API references should default to descriptive copy and outbound links rather than critical inline dependencies.

### Deployment

- Frontend deploys should remain independent from backend deploys.
- DNS changes should support future subdomains cleanly.

## 16. Testing Strategy

V1 implementation should include at least:

- schema validation for content collections
- component-level smoke testing where practical
- route verification for primary pages
- responsive verification for mobile and desktop breakpoints
- performance checks on animated sections
- manual verification that the site still feels composed with reduced motion
- accessibility verification for keyboard navigation, contrast, and motion reduction

The highest-risk area is the visual/motion system, not business logic. Testing and review should focus on preserving polish, readability, responsiveness, and restraint.

## 17. Rollout Strategy

### Phase 1

- Establish Astro project structure
- implement the visual system
- build homepage
- build core route skeletons
- migrate strongest existing project content

### Phase 2

- add experiments and API page
- add writings structure
- refine case studies

### Phase 3

- add content editing improvements if needed
- expand writing and experiments
- consider richer docs or deeper API integration

## 18. Open Decisions Reserved for Planning

The following should be resolved during implementation planning rather than design:

- exact typeface pairings
- exact color tokens and surface treatments
- final motion timings and sequencing
- exact content schema fields
- whether `GSAP` is necessary after prototype testing
- the first set of featured projects and experiments

## 19. Final Recommendation

Build `jjswigut.com` as an `Atmospheric Editorial` Astro site on Cloudflare Pages, backed by structured local content collections, with `api.jjswigut.com` remaining on Railway.

The site should stand out through craft, curation, composition, and motion discipline. It should feel premium and tactile first, slightly eccentric second, and never like a generic portfolio template or trend-following vibe-coded build.
