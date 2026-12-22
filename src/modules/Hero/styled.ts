import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";

const gradientFlow = keyframes`
    from { background-position: 0% 50%; }
    to { background-position: 200% 50%; }
`;

export const HeroWrapper = styled.section`
    position: relative;
    overflow: hidden;
    min-height: 780px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 90px 0;
    text-align: center;
    isolation: isolate;
`;

/** Faint engineering grid, faded towards the edges. */
export const HeroGrid = styled.div`
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: linear-gradient(var(--grid-line) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%);
`;

/** Soft light that follows the cursor (position set by `useSpotlight`). */
export const HeroSpotlight = styled.div`
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(
        520px circle at var(--spot-x, 50%) var(--spot-y, 35%),
        var(--spotlight),
        transparent 70%
    );
`;

export const CanvasContainer = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
`;

export const HeroContent = styled.div`
    position: relative;
    z-index: 1;
    width: 100%;

    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    max-width: 680px;
    margin: 0 auto;
`;

export const HeroHeadline = styled.h1`
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.02em;
    margin-bottom: 16px;
    color: var(--text-default);
`;

/** AI gradient that keeps flowing through the highlighted words. */
export const HeroHighlight = styled.span`
    display: block;
    background-image: var(--ai-gradient);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
    animation: ${gradientFlow} 8s linear infinite;
`;

export const HeroLead = styled.p`
    max-width: 640px;
    margin: 0 auto 28px;
    font-size: 1.05rem;
    line-height: 1.6;
`;
