import { configure, defineImgAutoParallax } from "img-auto-parallax";

let registered = false;

/**
 * Registers the `<img-auto-parallax>` custom element once on the client and enables
 * persistent browser caching for the depth model and estimated depth maps.
 */
export function ensureImgAutoParallax(): void {
    if (registered || typeof window === "undefined" || typeof customElements === "undefined") {
        return;
    }

    registered = true;
    configure({
        cacheModel: "cache-api",
        cacheDepthMap: "indexeddb",
    });
    defineImgAutoParallax();
}
