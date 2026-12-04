import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import CompressionPlugin from "vite-plugin-compression";

const fromSrc = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

/** Project aliases (mirror tsconfig "paths") so Vite resolves them in dev and build. */
const projectAliases = ["components", "modules", "styles", "layouts", "pages", "static", "utils", "data"].map(
    (folder) => ({ find: new RegExp(`^@${folder}/`), replacement: `${fromSrc(folder)}/` })
);

/** MUI packages that publish CommonJS at the root and ESM under /esm. */
const MUI_ESM_PACKAGE = /^@mui\/(system|utils|icons-material)(?:\/(?!esm\/)(.+))?$/;

/**
 * Server render only: load the ESM build of those MUI packages, because their root CommonJS
 * breaks Vite's dev SSR (`require is not defined`). The browser keeps Vite's normal
 * resolution; redirecting there too loads MUI twice and components lose the theme.
 * (The dev-only dark-theme repaint lives in src/components/ThemeRegistry.)
 */
const muiServerRender = () => ({
    name: "mui-server-render",
    enforce: "pre",
    async resolveId(id, importer, options) {
        if (!options?.ssr) return null;

        const muiMatch = id.match(MUI_ESM_PACKAGE);
        if (!muiMatch) return null;

        const [, pkg, subpath] = muiMatch;
        return this.resolve(`@mui/${pkg}/esm/${subpath ?? "index.js"}`, importer, { ...options, skipSelf: true });
    },
});

// https://astro.build/config
export default defineConfig({
    site: "https://codewithmauricio.tech",
    output: "static",
    trailingSlash: "never",
    integrations: [
        react(),
        sitemap({
            filter: (page) => !page.includes("/404"),
            changefreq: "monthly",
            priority: 0.7,
        }),
    ],
    vite: {
        plugins: [muiServerRender(), CompressionPlugin({ filter: /\.(js|css|html|svg|xml)$/i })],
        optimizeDeps: {
            // Keep bundled ONNX model URLs and onnxruntime-web WASM paths intact in dev.
            exclude: ["img-auto-parallax", "onnxruntime-web"],
        },
        resolve: {
            alias: projectAliases,
        },
        ssr: {
            // Bundle MUI and Swiper into the server render instead of loading them through
            // Node's CommonJS interop, which breaks default exports of the React components.
            noExternal: [/^@mui\//, "swiper"],
        },
    },
});
