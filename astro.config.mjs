import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://jjswigut.com",
  // Static output for now; add an adapter (e.g. @astrojs/cloudflare) at deploy time.
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
});
