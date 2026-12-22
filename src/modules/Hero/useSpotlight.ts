import { useEffect, type RefObject } from "react";

/**
 * Moves the hero spotlight with the mouse by writing `--spot-x` / `--spot-y` on the
 * section (no React re-render). Touch pointers are ignored.
 */
export const useSpotlight = (sectionRef: RefObject<HTMLElement | null>) => {
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        let frameId = 0;
        const handlePointerMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;

            cancelAnimationFrame(frameId);
            frameId = requestAnimationFrame(() => {
                const rect = section.getBoundingClientRect();
                section.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
                section.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
            });
        };

        section.addEventListener("pointermove", handlePointerMove, { passive: true });
        return () => {
            cancelAnimationFrame(frameId);
            section.removeEventListener("pointermove", handlePointerMove);
        };
    }, [sectionRef]);
};
