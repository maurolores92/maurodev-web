import { useEffect, useRef, useState, type FC } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isInViewport, prefersReducedMotion } from "./motion";

type CountUpProps = {
    /** Text that may start with a number, e.g. "+40% conversiones". Other text renders as-is. */
    text: string;
    duration?: number;
};

const LEADING_NUMBER = /^([+-]?)(\d+)(.*)$/s;

/** Splits "+40% conversiones" into its prefix, number and the rest. */
const parseLeadingNumber = (text: string) => {
    const match = text.match(LEADING_NUMBER);
    if (!match) return null;

    const [, sign, digits, rest] = match;
    return { sign, target: Number(digits), rest };
};

/**
 * Counts the leading number of a label up from 0 when it scrolls into view.
 * Renders the final text on the server and when motion is reduced.
 */
export const CountUp: FC<CountUpProps> = ({ text, duration = 1.4 }) => {
    const parsed = parseLeadingNumber(text);
    const elementRef = useRef<HTMLSpanElement | null>(null);
    const [current, setCurrent] = useState(parsed?.target ?? 0);

    useEffect(() => {
        const element = elementRef.current;
        if (!parsed || !element || prefersReducedMotion() || isInViewport(element)) return;

        gsap.registerPlugin(ScrollTrigger);
        const counter = { value: 0 };
        setCurrent(0);

        const tween = gsap.to(counter, {
            value: parsed.target,
            duration,
            ease: "power2.out",
            onUpdate: () => setCurrent(Math.round(counter.value)),
            scrollTrigger: { trigger: element, start: "top 92%", toggleActions: "play none none none" },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
        // `parsed` derives from `text`, so `text` is the real dependency.
    }, [text, duration]);

    if (!parsed) return <span>{text}</span>;

    return (
        <span ref={elementRef} style={{ fontVariantNumeric: "tabular-nums" }}>
            {parsed.sign}
            {current}
            {parsed.rest}
        </span>
    );
};
