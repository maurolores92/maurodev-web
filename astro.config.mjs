import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { gzipAssets } from "./integrations/gzip.mjs";

const fromSrc = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

/** Project aliases (mirror tsconfig "paths") so Vite resolves them in dev and build. */
const projectAliases = ["components", "modules", "styles", "layouts", "pages", "static", "utils", "data"].map(
    (folder) => ({ find: new RegExp(`^@${folder}/`), replacement: `${fromSrc(folder)}/` })
);

// https://astro.build/config
export default defineConfig({
    site: "https://codewithmauricio.tech",
    output: "static",
    // The hosting serves each page from its folder and redirects /about to /about/.
    trailingSlash: "always",
    integrations: [
        react(),
        sitemap({
            filter: (page) => !page.includes("/404"),
            changefreq: "monthly",
            priority: 0.7,
        }),
        gzipAssets(),
    ],
    vite: {
        resolve: {
            alias: projectAliases,
        },
        ssr: {
            // Bundle MUI into the server render instead of loading it through
            // Node's CommonJS interop, which breaks default exports of the React components.
            noExternal: [/^@mui\//],
        },
    },
});
