import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@utils/animations/motion";

/** Step groups (node + connector) inside the scroll box: scroll box > row > step group. */
const STEP_GROUP_SELECTOR = ":scope > * > *";

/**
 * On narrow screens the pipeline scrolls sideways: keep the running step centered.
 * Only the scroll box moves, never the page. The scroll box must be `position: relative`
 * so `offsetLeft` is measured from it.
 */
export const useFollowActiveStep = (activeStepIndex: number, isRunning: boolean) => {
    const scrollBoxRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const scrollBox = scrollBoxRef.current;
        if (!scrollBox || !isRunning || scrollBox.scrollWidth <= scrollBox.clientWidth) return;

        const stepGroup = scrollBox.querySelectorAll<HTMLElement>(STEP_GROUP_SELECTOR)[activeStepIndex];
        if (!stepGroup) return;

        const left = stepGroup.offsetLeft - (scrollBox.clientWidth - stepGroup.offsetWidth) / 2;
        scrollBox.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, [activeStepIndex, isRunning]);

    return scrollBoxRef;
};
