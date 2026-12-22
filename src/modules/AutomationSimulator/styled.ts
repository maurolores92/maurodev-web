import styled from "@emotion/styled";
import { css, keyframes } from "@emotion/react";

const travel = keyframes`
    from { transform: translateX(-100%); }
    to { transform: translateX(100%); }
`;

export const nodePulse = keyframes`
    0% { transform: scale(1); opacity: 0.55; }
    100% { transform: scale(1.18); opacity: 0; }
`;

const logIn = keyframes`
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: none; }
`;

const blink = keyframes`
    50% { opacity: 0; }
`;

export type ConnectorState = "idle" | "flowing" | "done";

/** Line between two pipeline nodes; a light "packet" travels along it while flowing. */
type ConnectorProps = { state: ConnectorState; color: string; travelMs: number };
const CONNECTOR_PROPS = new Set(["state", "color", "travelMs"]);

export const Connector = styled("span", {
    shouldForwardProp: (prop) => !CONNECTOR_PROPS.has(prop),
})<ConnectorProps>`
    position: relative;
    flex: 0 0 auto;
    width: 36px;
    height: 3px;
    border-radius: 3px;
    overflow: hidden;
    background: ${({ state }) => (state === "done" ? "var(--success)" : "var(--flow-track)")};
    transition: background-color 0.3s ease;

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, transparent, ${({ color }) => color}, transparent);
        transform: translateX(-100%);
        ${({ state, travelMs }) =>
            state === "flowing" &&
            css`
                animation: ${travel} ${travelMs}ms ease-in-out infinite;
            `}
    }

    @media (min-width: 900px) {
        width: 44px;
    }
`;

export const LogLine = styled.div`
    display: flex;
    gap: 12px;
    align-items: flex-start;
    flex-wrap: wrap;
    animation: ${logIn} 0.35s ease-out both;
`;

export const Cursor = styled.span`
    display: inline-block;
    width: 8px;
    height: 1em;
    vertical-align: text-bottom;
    background: #60a5fa;
    animation: ${blink} 1s steps(1) infinite;
`;
