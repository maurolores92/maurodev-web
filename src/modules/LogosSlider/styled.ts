import styled from "@emotion/styled";
import { Theme } from "@styles/colors";
import { MediaQuery } from "@styles/mediaQuery";

export const LogosSliderStyled = styled.section`
    padding: 80px 0;
    overflow: hidden;

    background: ${Theme.bgElement};

    ${MediaQuery.max("lg")} {
        padding: 50px 0;
    }

    h2 {
        margin-bottom: 8px;
    }
`;

export const Hint = styled.p`
    margin: 0 0 28px;
    font-size: 0.9rem;
    color: var(--text-muted);
`;

export const Rows = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

/** Floating label positioned by `useLogoTooltip` above the hovered tile. */
export const Tooltip = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 0.78rem;
    font-weight: 600;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--tooltip-text);
    background: var(--tooltip-bg);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease;

    &[data-visible] {
        opacity: 1;
    }

    /* Arrow pointing at the tile. */
    &::after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 5px solid transparent;
        border-top-color: var(--tooltip-bg);
    }
`;

/** Drag surface: fades the edges and turns the cursor into a hand. */
export const Viewport = styled.div`
    overflow: hidden;
    padding: 8px 0;
    cursor: grab;
    user-select: none;
    /* Vertical swipes keep scrolling the page; horizontal ones drag the row. */
    touch-action: pan-y;
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);

    &[data-dragging] {
        cursor: grabbing;
    }
`;

export const Track = styled.div`
    display: flex;
    width: max-content;
    will-change: transform;
`;

export const Logo = styled.div`
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 56px;
    height: 56px;
    /* Spacing as margin (not gap) so every repeated set has the exact same width. */
    margin-right: 16px;
    border: 1px solid var(--border);
    border-radius: 12px;
    /* Light tile in both themes: many brand logos are dark and need a light background. */
    background: var(--logo-tile);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    [data-dragging] & {
        transition: none;
    }

    &:hover {
        transform: translateY(-3px) scale(1.08);
        border-color: var(--accent);
        box-shadow: 0 10px 24px var(--accent-soft);
    }

    img {
        display: block;
        width: 28px;
        height: 28px;
        object-fit: contain;
        pointer-events: none;
    }

    ${MediaQuery.max("md")} {
        width: 48px;
        height: 48px;
        margin-right: 12px;
        border-radius: 10px;

        img {
            width: 24px;
            height: 24px;
        }
    }
`;
