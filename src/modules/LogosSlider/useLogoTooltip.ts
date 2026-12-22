import { useEffect, useRef } from "react";

/** Attribute on each logo tile holding its tooltip text (set in MarqueeRow). */
const TOOLTIP_ATTRIBUTE = "data-tooltip";
const GAP_ABOVE_LOGO_PX = 10;

/**
 * One floating tooltip for every marquee row. The rows clip their content
 * (`overflow: hidden`) and keep moving under a still mouse, so instead of a tooltip per
 * tile this follows whatever tile is under the cursor, frame by frame, while the mouse is
 * over the rows. Hidden while dragging and on touch (no hover there).
 * Everything goes through refs: no React re-render per frame.
 */
export const useLogoTooltip = () => {
    const rowsRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const rows = rowsRef.current;
        const tooltip = tooltipRef.current;
        if (!rows || !tooltip) return;

        const pointer = { x: 0, y: 0 };
        let frameId = 0;
        let currentText = "";

        const hide = () => {
            delete tooltip.dataset.visible;
            currentText = "";
        };

        const findHoveredLogo = () => {
            const element = document.elementFromPoint(pointer.x, pointer.y);
            if (!element || element.closest("[data-dragging]")) return null;
            return element.closest<HTMLElement>(`[${TOOLTIP_ATTRIBUTE}]`);
        };

        const update = () => {
            frameId = requestAnimationFrame(update);
            const logo = findHoveredLogo();
            if (!logo) {
                hide();
                return;
            }

            const text = logo.getAttribute(TOOLTIP_ATTRIBUTE) ?? "";
            if (text !== currentText) {
                tooltip.textContent = text;
                currentText = text;
            }

            const logoRect = logo.getBoundingClientRect();
            const rowsRect = rows.getBoundingClientRect();
            const left = logoRect.left + logoRect.width / 2 - rowsRect.left;
            const top = logoRect.top - rowsRect.top - GAP_ABOVE_LOGO_PX;
            tooltip.style.transform = `translate3d(${left}px, ${top}px, 0) translate(-50%, -100%)`;
            tooltip.dataset.visible = "true";
        };

        const onPointerMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            if (!frameId) frameId = requestAnimationFrame(update);
        };

        const onPointerLeave = () => {
            cancelAnimationFrame(frameId);
            frameId = 0;
            hide();
        };

        rows.addEventListener("pointermove", onPointerMove, { passive: true });
        rows.addEventListener("pointerleave", onPointerLeave);

        return () => {
            cancelAnimationFrame(frameId);
            rows.removeEventListener("pointermove", onPointerMove);
            rows.removeEventListener("pointerleave", onPointerLeave);
        };
    }, []);

    return { rowsRef, tooltipRef };
};
