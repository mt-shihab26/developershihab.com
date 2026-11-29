import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    site: "https://developershihab.com",
    output: "static",
    compressHTML: true,
    integrations: [react(), mdx(), sitemap()],
    server: { port: 5000 },
    vite: { plugins: [tailwindcss()] },
});
