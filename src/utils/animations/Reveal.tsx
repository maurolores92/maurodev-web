import { useEffect, useRef, type CSSProperties, type FC, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isInViewport, prefersReducedMotion } from "./motion";

export type RevealVariant = "up" | "mask" | "scale" | "blur";

type RevealProps = {
    children: ReactNode;
    /** Entrance style. `mask` wipes the content up from a clipped line (headings). */
    variant?: RevealVariant;
    /**
     * Animate the elements matched by this selector (relative to the wrapper) one after
     * another instead of the wrapper itself. E.g. `:scope > *` for the direct children.
     */
    stagger?: string;
    delay?: number;
    style?: CSSProperties;
};

const FROM_VARS: Record<RevealVariant, gsap.TweenVars> = {
    up: { opacity: 0, y: 36 },
    mask: { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" },
    scale: { opacity: 0, y: 24, scale: 0.94 },
    blur: { opacity: 0, y: 20, filter: "blur(10px)" },
};

const TO_CLEANUP = "transform,opacity,clipPath,filter";

/** `stagger` selector for the items of a grid (MUI `<Grid container>` or CSS grid) placed directly inside Reveal. */
export const GRID_ITEMS = ":scope > * > *";
/** `stagger` selector for the direct children of the Reveal wrapper. */
export const DIRECT_CHILDREN = ":scope > *";

/**
 * Scroll reveal with a few named entrances and optional stagger.
 * Content is server-rendered visible (SEO, no-JS); only what starts below the fold is
 * animated, and nothing moves when the user prefers reduced motion.
 */
export const Reveal: FC<RevealProps> = ({ children, variant = "up", stagger, delay = 0, style }) => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper || prefersReducedMotion() || isInViewport(wrapper)) return;

        gsap.registerPlugin(ScrollTrigger);
        const targets = stagger ? Array.from(wrapper.querySelectorAll(stagger)) : [wrapper];
        if (targets.length === 0) return;

        const tween = gsap.from(targets, {
            ...FROM_VARS[variant],
            duration: variant === "mask" ? 0.9 : 0.75,
            delay,
            ease: "power3.out",
            stagger: stagger ? 0.12 : 0,
            clearProps: TO_CLEANUP,
            scrollTrigger: {
                trigger: wrapper,
                start: "top 85%",
                toggleActions: "play none none none",
            },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [variant, stagger, delay]);

    return (
        <div ref={wrapperRef} style={style}>
            {children}
        </div>
    );
};
