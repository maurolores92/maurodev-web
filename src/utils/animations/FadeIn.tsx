import { useEffect, useRef, type FC, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type FadeInProps = {
    children: ReactNode;
    delay?: number;
};

const isInViewport = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
};

/**
 * Reveals its content on scroll.
 * Content is rendered visible (SEO, LCP, no-JS); only elements that start below the fold
 * are animated, and nothing animates when the user prefers reduced motion.
 */
export const FadeIn: FC<FadeInProps> = ({ children, delay = 0 }) => {
    const elementRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReducedMotion || isInViewport(element)) return;

        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.from(element, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            delay,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 90%",
                toggleActions: "play none none none",
            },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [delay]);

    return <div ref={elementRef}>{children}</div>;
};
