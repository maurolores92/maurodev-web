import { useEffect, useRef } from "react";
import type { MarqueeDirection } from "./types";

type UseDragMarqueeOptions = {
    /** Auto-scroll speed in px/s. */
    baseSpeed: number;
    initialDirection: MarqueeDirection;
    /** How many times the logo set is repeated in the track (for the seamless loop). */
    copies: number;
};

/** Speed multiplier while the mouse is over the row. */
const HOVER_SPEED_FACTOR = 0.2;
/** How fast the speed returns to the cruise speed after a throw (higher = sooner). */
const EASE_RATE = 2.2;
/** Released faster than this (px/s), the throw sets the row's new direction. */
const DIRECTION_THRESHOLD = 40;
const MAX_THROW_SPEED = 4500;
/** A pointer held still this long before release counts as a release without speed. */
const STILL_RELEASE_MS = 90;
const MAX_SKEW_DEG = 6;
const SKEW_PER_SPEED = 0.003;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

/** Keeps the offset inside (-setWidth, 0] so the repeated sets loop without a seam. */
const wrapOffset = (offset: number, setWidth: number) =>
    setWidth > 0 ? ((offset % setWidth) - setWidth) % setWidth : offset;

/**
 * Infinite logo row the user can drag and throw.
 * The throw keeps its momentum, eases back to the cruise speed and sets the new direction.
 * Runs only while the row is on screen; no auto-scroll with `prefers-reduced-motion`.
 * All motion goes through refs and `transform`, so it never re-renders React.
 */
export const useDragMarquee = ({ baseSpeed, initialDirection, copies }: UseDragMarqueeOptions) => {
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const state = {
            offset: 0,
            velocity: initialDirection * baseSpeed,
            direction: initialDirection as number,
            skew: 0,
            setWidth: 0,
            dragging: false,
            hovering: false,
            lastX: 0,
            lastMoveTime: 0,
            pointerId: -1,
        };
        let frameId = 0;
        let lastFrame = 0;

        const render = () => {
            track.style.transform = `translate3d(${state.offset}px, 0, 0) skewX(${state.skew}deg)`;
        };

        const tick = (now: number) => {
            const dt = Math.min((now - lastFrame) / 1000, 0.05);
            lastFrame = now;

            if (!state.dragging) {
                const cruise = reducedMotion.matches ? 0 : baseSpeed;
                const target = state.direction * cruise * (state.hovering ? HOVER_SPEED_FACTOR : 1);
                state.velocity += (target - state.velocity) * (1 - Math.exp(-dt * EASE_RATE));
                state.offset += state.velocity * dt;
            }

            const targetSkew = reducedMotion.matches ? 0 : clamp(-state.velocity * SKEW_PER_SPEED, MAX_SKEW_DEG);
            state.skew += (targetSkew - state.skew) * (1 - Math.exp(-dt * 10));
            state.offset = wrapOffset(state.offset, state.setWidth);
            render();
            frameId = requestAnimationFrame(tick);
        };

        const start = () => {
            if (frameId) return;
            lastFrame = performance.now();
            frameId = requestAnimationFrame(tick);
        };

        const stop = () => {
            cancelAnimationFrame(frameId);
            frameId = 0;
        };

        const onPointerDown = (event: PointerEvent) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            state.dragging = true;
            state.pointerId = event.pointerId;
            state.lastX = event.clientX;
            state.lastMoveTime = event.timeStamp;
            state.velocity = 0;
            viewport.setPointerCapture(event.pointerId);
            viewport.dataset.dragging = "true";
        };

        const onPointerMove = (event: PointerEvent) => {
            if (!state.dragging || event.pointerId !== state.pointerId) return;
            const dx = event.clientX - state.lastX;
            const dt = Math.max(event.timeStamp - state.lastMoveTime, 1) / 1000;
            state.offset += dx;
            // Smoothed release speed: recent movement weighs more.
            state.velocity = 0.75 * (dx / dt) + 0.25 * state.velocity;
            state.lastX = event.clientX;
            state.lastMoveTime = event.timeStamp;
        };

        const onPointerUp = (event: PointerEvent) => {
            if (!state.dragging || event.pointerId !== state.pointerId) return;
            state.dragging = false;
            delete viewport.dataset.dragging;
            if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);

            const heldStill = event.timeStamp - state.lastMoveTime > STILL_RELEASE_MS;
            state.velocity = heldStill ? 0 : clamp(state.velocity, MAX_THROW_SPEED);
            if (Math.abs(state.velocity) > DIRECTION_THRESHOLD) state.direction = Math.sign(state.velocity);
        };

        const onPointerEnter = (event: PointerEvent) => {
            if (event.pointerType === "mouse") state.hovering = true;
        };

        const onPointerLeave = () => {
            state.hovering = false;
        };

        const resizeObserver = new ResizeObserver(() => {
            state.setWidth = track.scrollWidth / copies;
        });

        const visibilityObserver = new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) start();
            else stop();
        });

        viewport.addEventListener("pointerdown", onPointerDown);
        viewport.addEventListener("pointermove", onPointerMove);
        viewport.addEventListener("pointerup", onPointerUp);
        viewport.addEventListener("pointercancel", onPointerUp);
        viewport.addEventListener("pointerenter", onPointerEnter);
        viewport.addEventListener("pointerleave", onPointerLeave);
        resizeObserver.observe(track);
        visibilityObserver.observe(viewport);

        return () => {
            stop();
            resizeObserver.disconnect();
            visibilityObserver.disconnect();
            viewport.removeEventListener("pointerdown", onPointerDown);
            viewport.removeEventListener("pointermove", onPointerMove);
            viewport.removeEventListener("pointerup", onPointerUp);
            viewport.removeEventListener("pointercancel", onPointerUp);
            viewport.removeEventListener("pointerenter", onPointerEnter);
            viewport.removeEventListener("pointerleave", onPointerLeave);
        };
    }, [baseSpeed, initialDirection, copies]);

    return { viewportRef, trackRef };
};
