import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@utils/animations/motion";
import { SCENARIOS } from "./data";

export const STEP_INTERVAL_MS = 700;
const NEXT_SCENARIO_DELAY_MS = 3800;
const AUTOPLAY_VISIBILITY = 0.35;

type Timers = {
    step: ReturnType<typeof setInterval> | null;
    next: ReturnType<typeof setTimeout> | null;
};

/**
 * Runs the pipeline demo step by step.
 * Demo mode: it starts by itself when the section scrolls into view and cycles through
 * the scenarios while visible, until the user picks a scenario or presses run.
 * With reduced motion the result is shown at once, without the step-by-step playback.
 *
 * Takes the section element (from a callback ref), not a ref object: the section can be
 * remounted (dev theme repaint) and the observer must follow the node on screen.
 */
export const useSimulationRunner = (section: HTMLElement | null) => {
    const [scenarioIndex, setScenarioIndex] = useState(0);
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const [visibleLogCount, setVisibleLogCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    const timersRef = useRef<Timers>({ step: null, next: null });
    const isAutoplayRef = useRef(true);
    const isVisibleRef = useRef(false);
    const hasPlayedRef = useRef(false);

    const clearTimers = () => {
        const timers = timersRef.current;
        if (timers.step) clearInterval(timers.step);
        if (timers.next) clearTimeout(timers.next);
        timersRef.current = { step: null, next: null };
    };

    const queueNextScenario = (index: number) => {
        timersRef.current.next = setTimeout(() => {
            if (!isVisibleRef.current || !isAutoplayRef.current) {
                // Out of view: play again from the next scenario when it comes back.
                hasPlayedRef.current = false;
                setScenarioIndex((index + 1) % SCENARIOS.length);
                return;
            }
            play((index + 1) % SCENARIOS.length);
        }, NEXT_SCENARIO_DELAY_MS);
    };

    const finish = (index: number) => {
        const { steps, logs } = SCENARIOS[index];
        clearTimers();
        setIsRunning(false);
        setActiveStepIndex(steps.length);
        setVisibleLogCount(logs.length);

        if (isAutoplayRef.current && !prefersReducedMotion()) queueNextScenario(index);
    };

    const play = (index: number) => {
        clearTimers();
        hasPlayedRef.current = true;
        setScenarioIndex(index);

        if (prefersReducedMotion()) {
            finish(index);
            return;
        }

        const { steps, logs } = SCENARIOS[index];
        let currentStep = 0;
        setIsRunning(true);
        setActiveStepIndex(0);
        setVisibleLogCount(1);

        timersRef.current.step = setInterval(() => {
            currentStep += 1;
            if (currentStep >= steps.length) {
                finish(index);
                return;
            }
            setActiveStepIndex(currentStep);
            setVisibleLogCount(Math.min(currentStep + 1, logs.length));
        }, STEP_INTERVAL_MS);
    };

    /** Manual run from the button: the demo stops cycling on its own. */
    const run = () => {
        isAutoplayRef.current = false;
        play(scenarioIndex);
    };

    const selectScenario = (index: number) => {
        isAutoplayRef.current = false;
        clearTimers();
        setScenarioIndex(index);
        setActiveStepIndex(0);
        setVisibleLogCount(0);
        setIsRunning(false);
    };

    // The observer is created once; it reaches the latest render through this ref.
    const autoplayRef = useRef(() => {});
    autoplayRef.current = () => {
        if (hasPlayedRef.current || !isAutoplayRef.current) return;
        play(scenarioIndex);
    };

    useEffect(() => {
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisibleRef.current = entry.isIntersecting;
                if (entry.isIntersecting) autoplayRef.current();
            },
            { threshold: AUTOPLAY_VISIBILITY }
        );
        observer.observe(section);

        return () => {
            observer.disconnect();
            clearTimers();
        };
    }, [section]);

    return {
        scenario: SCENARIOS[scenarioIndex],
        scenarioIndex,
        activeStepIndex,
        visibleLogCount,
        isRunning,
        run,
        selectScenario,
    };
};
