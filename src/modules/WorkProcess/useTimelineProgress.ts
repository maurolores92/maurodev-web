import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@utils/animations/motion";

/**
 * Draws the timeline line with the scroll (scrubbed) and returns how many nodes it has
 * reached. Server render and reduced motion show the finished timeline.
 */
export const useTimelineProgress = (nodeCount: number) => {
    const timelineRef = useRef<HTMLDivElement | null>(null);
    const fillRef = useRef<HTMLDivElement | null>(null);
    const [activeCount, setActiveCount] = useState(nodeCount);

    useEffect(() => {
        const timeline = timelineRef.current;
        const fill = fillRef.current;
        if (!timeline || !fill || prefersReducedMotion()) return;

        gsap.registerPlugin(ScrollTrigger);
        // Node i sits at i / (nodeCount - 1) of the line.
        const toActiveCount = (progress: number) =>
            Math.min(nodeCount, Math.floor(progress * (nodeCount - 1) + 0.02) + 1);

        const tween = gsap.fromTo(
            fill,
            { scaleX: 0 },
            {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: timeline,
                    start: "top 80%",
                    end: "top 30%",
                    scrub: 0.6,
                    onUpdate: (self) => setActiveCount(toActiveCount(self.progress)),
                    onRefresh: (self) => setActiveCount(toActiveCount(self.progress)),
                },
            }
        );

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [nodeCount]);

    return { timelineRef, fillRef, activeCount };
};
