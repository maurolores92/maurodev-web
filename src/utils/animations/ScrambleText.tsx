import { useEffect, useState, type FC } from "react";
import { prefersReducedMotion } from "./motion";

type ScrambleTextProps = {
    text: string;
    /** Milliseconds before the decode starts. */
    delay?: number;
    /** Milliseconds to decode the whole text. */
    duration?: number;
};

const GLYPHS = "01<>/{}[]#$%&*+=_ABCDEFXZ";
/** Characters ahead of the decoded part that show random glyphs. */
const SCRAMBLE_WINDOW = 5;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const scrambleSlice = (slice: string) =>
    Array.from(slice, (char) => (char === " " ? " " : randomGlyph())).join("");

type Frame = { decoded: string; scrambled: string; pending: string };

/**
 * "Decodes" a text left to right like a terminal. The final text is server-rendered;
 * the effect only plays after hydration. Characters not reached yet keep their real
 * glyphs (hidden) so the line never reflows while it decodes.
 * The parent heading should carry the full text in `aria-label`.
 */
export const ScrambleText: FC<ScrambleTextProps> = ({ text, delay = 0, duration = 1100 }) => {
    const [frame, setFrame] = useState<Frame>({ decoded: text, scrambled: "", pending: "" });

    useEffect(() => {
        if (prefersReducedMotion()) return;

        let frameId = 0;
        let startTime = 0;

        const tick = (now: number) => {
            if (!startTime) startTime = now;
            const progress = Math.min(1, (now - startTime - delay) / duration);
            const decodedCount = Math.max(0, Math.floor(progress * text.length));
            const windowEnd = Math.min(text.length, decodedCount + SCRAMBLE_WINDOW);

            setFrame({
                decoded: text.slice(0, decodedCount),
                scrambled: scrambleSlice(text.slice(decodedCount, windowEnd)),
                pending: text.slice(windowEnd),
            });

            if (progress < 1) frameId = requestAnimationFrame(tick);
        };

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, [text, delay, duration]);

    return (
        <>
            {frame.decoded}
            {frame.scrambled && <span style={{ opacity: 0.7 }}>{frame.scrambled}</span>}
            {frame.pending && <span style={{ visibility: "hidden" }}>{frame.pending}</span>}
        </>
    );
};
