import styled from "@emotion/styled";
import { MediaQuery } from "@styles/mediaQuery";

/** Desktop-only progress line above the four step cards. */
export const Timeline = styled.div`
    display: none;
    position: relative;
    height: 40px;
    margin-bottom: 28px;

    /* Four columns from MUI's "lg" (1200px), which is "xl" in MediaQuery. */
    ${MediaQuery.min("xl")} {
        display: block;
    }
`;

/** Line between the first and the last node (left/right set from the column count). */
export const Track = styled.div`
    position: absolute;
    top: 50%;
    height: 3px;
    border-radius: 3px;
    transform: translateY(-50%);
    background: var(--flow-track);
    overflow: hidden;
`;

const STYLE_ONLY_PROPS = new Set(["gradient", "color", "isActive"]);
const shouldForwardProp = (prop: string) => !STYLE_ONLY_PROPS.has(prop);

export const TrackFill = styled("div", { shouldForwardProp })<{ gradient: string }>`
    position: absolute;
    inset: 0;
    background: ${({ gradient }) => gradient};
    transform-origin: left center;
`;

export const Node = styled("span", { shouldForwardProp })<{ color: string; isActive: boolean }>`
    position: absolute;
    top: 50%;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-size: 0.85rem;
    font-weight: 800;
    transform: translate(-50%, -50%) scale(${({ isActive }) => (isActive ? 1.08 : 1)});
    border: 2px solid ${({ color, isActive }) => (isActive ? color : "var(--border)")};
    background: ${({ color, isActive }) => (isActive ? color : "var(--surface)")};
    color: ${({ isActive }) => (isActive ? "#FFFFFF" : "var(--text-muted)")};
    box-shadow: ${({ color, isActive }) => (isActive ? `0 0 0 6px ${color}26, 0 0 24px ${color}66` : "none")};
    transition: background-color 0.35s ease, border-color 0.35s ease, color 0.35s ease,
        box-shadow 0.35s ease, transform 0.35s ease;
`;
