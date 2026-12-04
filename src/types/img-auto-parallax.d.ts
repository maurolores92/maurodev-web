import type { CSSProperties } from "react";

interface ImgAutoParallaxBaseAttributes {
    src?: string;
    srcset?: string;
    sizes?: string;
    alt?: string;
    width?: number | string;
    height?: number | string;
    loading?: "lazy" | "eager";
    decoding?: "async" | "sync" | "auto";
    crossorigin?: "" | "anonymous" | "use-credentials";
    referrerpolicy?: string;
    fetchpriority?: "high" | "low" | "auto";
    disabled?: boolean | "";
    renderer?: "auto" | "webgpu" | "webgl" | "static";
    model?: string;
    "src-depth"?: string;
    "cache-model"?: "cache-api" | "indexeddb" | "none";
    "cache-depth-map"?: "session" | "indexeddb" | "none";
    strength?: number | string;
    "focus-depth"?: number | string;
    smoothing?: number | string;
    resolution?: number | string;
    trigger?: string;
    "trigger-target"?: string;
    "trigger-hover-target"?: string;
    "trigger-scroll-target"?: string;
    multiplier?: number | string;
    idle?: "none" | "sway";
    view?: "image" | "depth";
    "focus-blur"?: number | string;
    "focus-blur-on"?: "always" | "hover";
    layer?: "image" | "foreground" | "flat" | "background";
    cutoff?: number | string;
    class?: string;
    id?: string;
    "aria-hidden"?: boolean | "true" | "false";
    "aria-label"?: string;
}

declare global {
    namespace JSX {
        interface IntrinsicElements {
            "img-auto-parallax": ImgAutoParallaxBaseAttributes & {
                style?: CSSProperties;
            };
        }
    }

    namespace astroHTML.JSX {
        interface IntrinsicElements {
            "img-auto-parallax": ImgAutoParallaxBaseAttributes & {
                style?: string | Record<string, string | number>;
            };
        }
    }
}

export {};
