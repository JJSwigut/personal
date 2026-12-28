import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://jjswigut.com",
  // Static output for now; add an adapter (e.g. @astrojs/cloudflare) at deploy time.
  output: "static",
  integrations: [mdx()],
  redirects: { "/experiments": "/projects" },
  build: {
    inlineStylesheets: "auto",
  },
});
