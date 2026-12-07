import styled from "@emotion/styled";
import { Theme } from "@styles/colors";
import { MediaQuery } from "@styles/mediaQuery";

export const LogosSliderStyled = styled.section`
    padding: 100px 0;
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
    margin: 0 0 40px;
    font-size: 0.9rem;
    color: var(--text-muted);
`;

export const Rows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

/** Drag surface: fades the edges and turns the cursor into a hand. */
export const Viewport = styled.div`
    overflow: hidden;
    padding: 12px 0;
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
    width: 80px;
    height: 80px;
    /* Spacing as margin (not gap) so every repeated set has the exact same width. */
    margin-right: 24px;
    border: 1px solid var(--border);
    border-radius: 16px;
    /* Light tile in both themes: many brand logos are dark and need a light background. */
    background: var(--logo-tile);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

    [data-dragging] & {
        transition: none;
    }

    &:hover {
        transform: translateY(-4px) scale(1.06);
        border-color: var(--accent);
        box-shadow: 0 10px 24px var(--accent-soft);
    }

    img {
        display: block;
        width: 40px;
        height: 40px;
        object-fit: contain;
        pointer-events: none;
    }

    ${MediaQuery.max("md")} {
        width: 64px;
        height: 64px;
        margin-right: 16px;
        border-radius: 12px;

        img {
            width: 32px;
            height: 32px;
        }
    }
`;
