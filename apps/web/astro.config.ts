import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { base, site } from "./src/config/site";

export default defineConfig({
  site: new URL(site.url).origin,
  base: base || "/",
  // The folder matches the address, so the host serves /inyatv/... as it is.
  outDir: `./dist${base}`,
  trailingSlash: "always",
  integrations: [mdx(), react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
