# Personal Website Refresh Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `jjswigut.com` from the current Kobweb site into an Astro-based atmospheric editorial personal site on Cloudflare Pages, while keeping `api.jjswigut.com` on Railway.

**Architecture:** Replace the existing frontend in-place with an Astro + React-islands app that reads typed content collections for work, experiments, writings, and site metadata. Keep the main site statically built and content-driven, reserve client-side animation for a few intentional islands, and avoid runtime coupling to the Railway APIs.

**Tech Stack:** Astro, TypeScript, React islands, Motion, MDX/content collections, Vitest, Playwright, Cloudflare adapter, npm

---

## File Structure Map

### Remove or retire

- Delete: `build.gradle.kts`
- Delete: `settings.gradle.kts`
- Delete: `gradle.properties`
- Delete: `gradlew`
- Delete: `gradlew.bat`
- Delete: `gradle/`
- Delete: `site/`

### Create or modify

- Modify: `.gitignore`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `astro.config.mjs`
- Create: `public/favicon.svg`
- Create: `public/images/projects/`
- Create: `src/content/config.ts`
- Create: `src/content/projects/*.mdx`
- Create: `src/content/experiments/*.mdx`
- Create: `src/content/writings/*.mdx`
- Create: `src/content/site/home.json`
- Create: `src/content/site/navigation.json`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/chrome/SiteHeader.astro`
- Create: `src/components/chrome/SiteFooter.astro`
- Create: `src/components/home/Hero.astro`
- Create: `src/components/home/SelectedWorkRail.astro`
- Create: `src/components/home/PointOfView.astro`
- Create: `src/components/home/ExperimentsPreview.astro`
- Create: `src/components/home/ClosingNote.astro`
- Create: `src/components/motion/FadeIn.tsx`
- Create: `src/components/motion/HeroScene.tsx`
- Create: `src/components/ui/SectionShell.astro`
- Create: `src/components/ui/ProjectListItem.astro`
- Create: `src/components/ui/RichText.astro`
- Create: `src/lib/content.ts`
- Create: `src/lib/motion.ts`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/styles/prose.css`
- Create: `src/pages/index.astro`
- Create: `src/pages/about.astro`
- Create: `src/pages/api.astro`
- Create: `src/pages/work/index.astro`
- Create: `src/pages/work/[slug].astro`
- Create: `src/pages/experiments/index.astro`
- Create: `src/pages/experiments/[slug].astro`
- Create: `src/pages/writings/index.astro`
- Create: `src/pages/writings/[slug].astro`
- Create: `src/pages/404.astro`
- Create: `tests/content-schema.test.ts`
- Create: `tests/routing.test.ts`
- Create: `e2e/smoke.spec.ts`
- Create: `e2e/reduced-motion.spec.ts`
- Create: `playwright.config.ts`
- Create: `README.md`

## Chunk 1: Project Foundation and Tooling

### Task 1: Replace Gradle/Kobweb scaffolding with Astro scaffolding

**Files:**
- Modify: `/Users/swig/kobweb/PersonalWebsite/.gitignore`
- Create: `/Users/swig/kobweb/PersonalWebsite/package.json`
- Create: `/Users/swig/kobweb/PersonalWebsite/tsconfig.json`
- Create: `/Users/swig/kobweb/PersonalWebsite/astro.config.mjs`
- Modify: `/Users/swig/kobweb/PersonalWebsite/README.md`

- [ ] **Step 1: Extend ignore rules for the new toolchain**

Add at least:

```gitignore
node_modules
dist
.astro
playwright-report
test-results
.superpowers
```

- [ ] **Step 2: Write the failing install/bootstrap command**

Run: `npm install`

Expected: FAIL because `package.json` does not exist yet.

- [ ] **Step 3: Create `package.json` with the Astro toolchain**

Use:

```json
{
  "name": "personal-website",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "test": "vitest run",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@astrojs/cloudflare": "^12.6.0",
    "@astrojs/mdx": "^4.4.0",
    "@astrojs/react": "^4.4.0",
    "astro": "^5.13.0",
    "motion": "^12.23.0",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "zod": "^4.0.0"
  },
  "devDependencies": {
    "@playwright/test": "^1.55.0",
    "typescript": "^5.9.0",
    "vitest": "^3.2.0"
  }
}
```

- [ ] **Step 4: Create `tsconfig.json` and `astro.config.mjs`**

Use:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": "."
  }
}
```

```js
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";

export default defineConfig({
  adapter: cloudflare(),
  integrations: [mdx(), react()],
  output: "server"
});
```

- [ ] **Step 5: Run install and type checks**

Run: `npm install && npm run check`

Expected: install succeeds; `astro check` may still fail until pages exist.

- [ ] **Step 6: Rewrite `README.md` with the new setup**

Document:
- Astro frontend
- Cloudflare Pages target
- Railway API separation
- key scripts

- [ ] **Step 7: Commit foundation bootstrap**

Run:

```bash
git add .gitignore package.json tsconfig.json astro.config.mjs README.md package-lock.json
git commit -m "chore: bootstrap Astro site"
```

### Task 2: Add baseline tests and route skeletons before styling

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/index.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/about.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/api.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/work/index.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/experiments/index.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/writings/index.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/404.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/tests/routing.test.ts`

- [ ] **Step 1: Write the failing routing test**

Create:

```ts
import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";

describe("route skeleton", () => {
  it("includes the primary top-level pages", () => {
    const files = readdirSync("src/pages");
    expect(files).toEqual(expect.arrayContaining(["index.astro", "about.astro", "api.astro"]));
  });
});
```

- [ ] **Step 2: Run the routing test to verify failure**

Run: `npm test -- tests/routing.test.ts`

Expected: FAIL because `src/pages` or page files do not exist yet.

- [ ] **Step 3: Create minimal route files**

Each file should return a valid page shell, for example:

```astro
---
const title = "Home";
---
<html lang="en">
  <head><title>{title}</title></head>
  <body><main>{title}</main></body>
</html>
```

- [ ] **Step 4: Re-run the routing test**

Run: `npm test -- tests/routing.test.ts`

Expected: PASS

- [ ] **Step 5: Run Astro check**

Run: `npm run check`

Expected: PASS with minimal routes in place.

- [ ] **Step 6: Commit the route skeleton**

Run:

```bash
git add src/pages tests/routing.test.ts
git commit -m "test: add route skeleton coverage"
```

## Chunk 2: Content Model and Data Layer

### Task 3: Define content collections for projects, experiments, writings, and site metadata

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/config.ts`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/site/home.json`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/site/navigation.json`
- Create: `/Users/swig/kobweb/PersonalWebsite/tests/content-schema.test.ts`

- [ ] **Step 1: Write the failing content schema test**

Create:

```ts
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("site content", () => {
  it("defines a homepage payload with hero and contact keys", () => {
    const raw = JSON.parse(readFileSync("src/content/site/home.json", "utf8"));
    expect(raw).toHaveProperty("hero");
    expect(raw).toHaveProperty("contact");
  });
});
```

- [ ] **Step 2: Run the schema test to verify failure**

Run: `npm test -- tests/content-schema.test.ts`

Expected: FAIL because the content files do not exist yet.

- [ ] **Step 3: Create `src/content/config.ts` with explicit schemas**

Use:

```ts
import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    role: z.string(),
    platform: z.string(),
    featured: z.boolean().default(false),
    order: z.number(),
    heroImage: z.string(),
    tags: z.array(z.string()),
    outcomes: z.array(z.string()).min(1)
  })
});

const experiments = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    status: z.enum(["live", "prototype", "archive"]),
    order: z.number()
  })
});

const writings = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    publishedAt: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

const site = defineCollection({ type: "data" });

export const collections = { projects, experiments, writings, site };
```

- [ ] **Step 4: Create minimal `home.json` and `navigation.json`**

Include fields such as:

```json
{
  "hero": {
    "eyebrow": "Personal internet home",
    "headline": "Building apps that feel tactile, deliberate, and alive.",
    "body": "Mobile product work, experiments, and selected internet artifacts."
  },
  "contact": {
    "email": "jjswigut@gmail.com"
  }
}
```

- [ ] **Step 5: Re-run tests and Astro checks**

Run: `npm test -- tests/content-schema.test.ts && npm run check`

Expected: PASS

- [ ] **Step 6: Commit the content foundation**

Run:

```bash
git add src/content tests/content-schema.test.ts
git commit -m "feat: define site content collections"
```

### Task 4: Seed the first curated content entries

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/projects/shiftkey-wallet.mdx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/projects/paymint.mdx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/projects/uber-pro-card.mdx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/experiments/x402-endpoints.mdx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/experiments/personal-tools.mdx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/content/writings/.gitkeep`
- Create: `/Users/swig/kobweb/PersonalWebsite/public/images/projects/...`

- [ ] **Step 1: Copy or move the best existing project assets into `public/images/projects`**

Preserve only the strongest images needed for featured work. Do not migrate every screenshot blindly.

- [ ] **Step 2: Create the first failing content-load sanity test**

Extend `tests/content-schema.test.ts` with:

```ts
import { readdirSync, readFileSync } from "node:fs";

it("has at least three featured project entries planned for launch", () => {
  const files = readdirSync("src/content/projects").filter((file) => file.endsWith(".mdx"));
  const featured = files.filter((file) => readFileSync(`src/content/projects/${file}`, "utf8").includes("featured: true"));
  expect(featured).toHaveLength(3);
});
```

- [ ] **Step 3: Add the three launch project entries**

Frontmatter example:

```mdx
---
title: ShiftKey Wallet
slug: shiftkey-wallet
summary: A mobile product case study focused on trust, utility, and product polish.
role: Android Engineer
platform: Android
featured: true
order: 1
heroImage: /images/projects/shiftkey/hero.png
tags: [Android, Fintech, Product]
outcomes:
  - Built customer-facing wallet flows
  - Balanced utility with product polish
---
```

- [ ] **Step 4: Add two experiment entries**

One should represent the Railway-hosted x402 work; one should represent the broader personal-tools direction.

- [ ] **Step 5: Re-run checks**

Run: `npm test -- tests/content-schema.test.ts && npm run check`

Expected: PASS

- [ ] **Step 6: Commit seeded content**

Run:

```bash
git add src/content public/images/projects tests/content-schema.test.ts
git commit -m "feat: seed launch content entries"
```

## Chunk 3: Visual System, Pages, and Deployment

### Task 5: Build the shared layout and atmospheric editorial visual system

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/layouts/BaseLayout.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/chrome/SiteHeader.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/chrome/SiteFooter.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/ui/SectionShell.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/styles/tokens.css`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/styles/global.css`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/styles/prose.css`

- [ ] **Step 1: Write a failing visual-system smoke test**

Extend `tests/routing.test.ts` with:

```ts
it("defines design token stylesheets", () => {
  const files = readdirSync("src/styles");
  expect(files).toEqual(expect.arrayContaining(["tokens.css", "global.css", "prose.css"]));
});
```

- [ ] **Step 2: Run the smoke test to verify failure**

Run: `npm test -- tests/routing.test.ts`

Expected: FAIL because the stylesheet files do not exist yet.

- [ ] **Step 3: Create the design tokens**

Define:
- warm background tokens
- text hierarchy colors
- surface gradients
- spacing scale
- radius scale biased away from generic pill-heavy UI
- motion timing tokens

Example:

```css
:root {
  --color-bg: #120f0d;
  --color-bg-elevated: #1e1713;
  --color-text: #f4ecdf;
  --color-muted: #c8b9a5;
  --color-accent: #bf7b4e;
  --radius-card: 1.125rem;
  --space-6: 1.5rem;
  --duration-hero: 700ms;
}
```

- [ ] **Step 4: Create `BaseLayout.astro` and shared chrome**

Responsibilities:
- metadata and canonical URL hooks
- global stylesheet imports
- header and footer
- reduced-motion body class hook

- [ ] **Step 5: Re-run tests and Astro checks**

Run: `npm test -- tests/routing.test.ts && npm run check`

Expected: PASS

- [ ] **Step 6: Commit the visual foundation**

Run:

```bash
git add src/layouts src/components/chrome src/components/ui src/styles tests/routing.test.ts
git commit -m "feat: add atmospheric editorial design system"
```

### Task 6: Implement the homepage and primary route pages

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/home/Hero.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/home/SelectedWorkRail.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/home/PointOfView.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/home/ExperimentsPreview.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/home/ClosingNote.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/index.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/about.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/api.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/work/index.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/experiments/index.astro`
- Modify: `/Users/swig/kobweb/PersonalWebsite/src/pages/writings/index.astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/lib/content.ts`

- [ ] **Step 1: Write a failing homepage content test**

Add:

```ts
it("renders the homepage sections in the implementation shell", async () => {
  const markup = readFileSync("src/pages/index.astro", "utf8");
  expect(markup).toContain("Hero");
  expect(markup).toContain("SelectedWorkRail");
  expect(markup).toContain("PointOfView");
});
```

- [ ] **Step 2: Run the test to verify failure**

Run: `npm test -- tests/routing.test.ts`

Expected: FAIL because the homepage still contains only placeholder markup.

- [ ] **Step 3: Create `src/lib/content.ts` helpers**

Provide helpers like:

```ts
import { getCollection } from "astro:content";

export async function getFeaturedProjects() {
  const projects = await getCollection("projects");
  return projects.filter((entry) => entry.data.featured).sort((a, b) => a.data.order - b.data.order);
}
```

- [ ] **Step 4: Build homepage sections and wire `index.astro`**

Requirements:
- cinematic hero
- selected work rail
- point-of-view section
- experiments preview
- closing/contact section

- [ ] **Step 5: Build the secondary index pages**

Requirements:
- `work/index.astro` lists curated projects
- `experiments/index.astro` lists experiments
- `writings/index.astro` gracefully handles sparse content
- `about.astro` and `api.astro` use curated editorial copy

- [ ] **Step 6: Run checks**

Run: `npm test -- tests/routing.test.ts && npm run check`

Expected: PASS

- [ ] **Step 7: Commit page implementation**

Run:

```bash
git add src/components/home src/pages src/lib/content.ts tests/routing.test.ts
git commit -m "feat: implement primary site pages"
```

### Task 7: Add motion islands and detail pages with accessibility coverage

**Files:**
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/motion/FadeIn.tsx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/components/motion/HeroScene.tsx`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/lib/motion.ts`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/work/[slug].astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/experiments/[slug].astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/src/pages/writings/[slug].astro`
- Create: `/Users/swig/kobweb/PersonalWebsite/e2e/smoke.spec.ts`
- Create: `/Users/swig/kobweb/PersonalWebsite/e2e/reduced-motion.spec.ts`
- Create: `/Users/swig/kobweb/PersonalWebsite/playwright.config.ts`

- [ ] **Step 1: Write the failing reduced-motion E2E test**

Create `playwright.config.ts` with a local preview server:

```ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4321",
    port: 4321,
    reuseExistingServer: !process.env.CI
  },
  use: {
    baseURL: "http://127.0.0.1:4321"
  }
});
```

Then add:

Use:

```ts
import { test, expect } from "@playwright/test";

test("homepage remains readable with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /josh|building/i })).toBeVisible();
});
```

- [ ] **Step 2: Run the E2E test to verify failure**

Run: `npx playwright install --with-deps`
Expected: browser dependencies install successfully.

Then run: `npm run test:e2e -- reduced-motion.spec.ts`

Expected: FAIL because the app is not serving a complete implementation yet.

- [ ] **Step 3: Build motion helpers with explicit reduced-motion guards**

Requirements:
- no infinite loops
- reveal components can disable transforms when reduced motion is on
- hero sequence falls back to static composition

- [ ] **Step 4: Build detail pages**

Requirements:
- `work/[slug].astro` renders MDX case studies
- `experiments/[slug].astro` renders experiment detail pages
- `writings/[slug].astro` exists even if launch content is sparse

- [ ] **Step 5: Run full verification**

Run:

```bash
npm run check
npm test
npm run build
npm run test:e2e
```

Expected:
- Astro checks pass
- Vitest passes
- build succeeds
- Playwright smoke and reduced-motion tests pass

- [ ] **Step 6: Commit motion and detail pages**

Run:

```bash
git add src/components/motion src/lib/motion.ts src/pages/work src/pages/experiments src/pages/writings e2e playwright.config.ts
git commit -m "feat: add motion system and content detail pages"
```

### Task 8: Final cleanup, deployment wiring, and migration removal

**Files:**
- Delete: `/Users/swig/kobweb/PersonalWebsite/build.gradle.kts`
- Delete: `/Users/swig/kobweb/PersonalWebsite/settings.gradle.kts`
- Delete: `/Users/swig/kobweb/PersonalWebsite/gradle.properties`
- Delete: `/Users/swig/kobweb/PersonalWebsite/gradlew`
- Delete: `/Users/swig/kobweb/PersonalWebsite/gradlew.bat`
- Delete: `/Users/swig/kobweb/PersonalWebsite/gradle/`
- Delete: `/Users/swig/kobweb/PersonalWebsite/site/`
- Modify: `/Users/swig/kobweb/PersonalWebsite/README.md`

- [ ] **Step 1: Verify no required assets remain only in the Kobweb tree**

Run: `find site/src/jsMain/resources/public -type f | sort`

Expected: remaining files, if any, are either migrated or intentionally discarded.

- [ ] **Step 2: Delete obsolete Kobweb and Gradle files**

Remove only after the Astro site is building and assets are migrated.

- [ ] **Step 3: Update deployment documentation**

Document:
- Cloudflare Pages build command: `npm run build`
- output mode
- domain setup for `jjswigut.com`
- Railway ownership of `api.jjswigut.com`

- [ ] **Step 4: Run final verification after cleanup**

Run:

```bash
npm run check
npm test
npm run build
```

Expected: PASS with no remaining Gradle/Kobweb dependency.

- [ ] **Step 5: Commit the migration cleanup**

Run:

```bash
git add -A
git commit -m "refactor: replace Kobweb site with Astro implementation"
```
