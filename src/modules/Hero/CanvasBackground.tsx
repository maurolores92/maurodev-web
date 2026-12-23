import { type FC, type RefObject, useEffect, useRef } from "react";
import * as S from "./styled";
import { useThemeMode } from "@utils/theme/useThemeMode";
import {
    Particle,
    drawNetworkFrame,
    getParticlesCount,
    type PointerState,
} from "./particleNetwork";

interface CanvasBackgroundProps {
    parentRef?: RefObject<HTMLElement | null>;
}

const START_DELAY_MS = 1200;

const PARTICLE_COLOR = { dark: "#FFFFFF", light: "#1B263B" } as const;

export const CanvasBackground: FC<CanvasBackgroundProps> = ({ parentRef }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const pointerRef = useRef<PointerState>({ x: 0, y: 0, isHovering: false });
    const themeMode = useThemeMode();
    const color = PARTICLE_COLOR[themeMode];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const parent =
            parentRef?.current || canvas.closest("section") || canvas.parentElement;
        const ctx = canvas.getContext("2d");
        if (!parent || !ctx) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let animationFrameId = 0;
        let particles: Particle[] = [];
        let isOnScreen = true;
        let isReady = false;

        const renderFrame = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawNetworkFrame(ctx, particles, pointerRef.current, color);
        };

        const resizeCanvas = () => {
            const rect = parent.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            canvas.width = rect.width;
            canvas.height = rect.height;
            particles = Array.from(
                { length: getParticlesCount(rect.width) },
                () => new Particle(rect.width, rect.height)
            );
            if (prefersReducedMotion) renderFrame();
        };

        const animate = () => {
            particles.forEach((particle) =>
                particle.update(pointerRef.current, canvas.width, canvas.height)
            );
            renderFrame();
            animationFrameId = requestAnimationFrame(animate);
        };

        const stop = () => cancelAnimationFrame(animationFrameId);
        const start = () => {
            stop();
            if (!isReady || prefersReducedMotion || !isOnScreen || document.hidden) return;
            animationFrameId = requestAnimationFrame(animate);
        };

        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(parent);
        resizeCanvas();

        // Pause the loop when the hero leaves the viewport or the tab is hidden.
        const visibilityObserver = new IntersectionObserver(([entry]) => {
            isOnScreen = entry.isIntersecting;
            start();
        });
        visibilityObserver.observe(parent);

        const handleVisibilityChange = () => start();
        const handleMouseMove = (event: MouseEvent) => {
            const rect = parent.getBoundingClientRect();
            pointerRef.current = {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top,
                isHovering: true,
            };
        };
        const handleMouseLeave = () => {
            pointerRef.current = { ...pointerRef.current, isHovering: false };
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        parent.addEventListener("mousemove", handleMouseMove, { passive: true });
        parent.addEventListener("mouseleave", handleMouseLeave, { passive: true });

        // The background waits until the page is ready, so it never competes with the content.
        const startTimer = window.setTimeout(() => {
            isReady = true;
            start();
        }, START_DELAY_MS);

        return () => {
            window.clearTimeout(startTimer);
            stop();
            resizeObserver.disconnect();
            visibilityObserver.disconnect();
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            parent.removeEventListener("mousemove", handleMouseMove);
            parent.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [color, parentRef]);

    return (
        <S.CanvasContainer aria-hidden="true">
            <canvas
                ref={canvasRef}
                style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                }}
            />
        </S.CanvasContainer>
    );
};
