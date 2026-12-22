import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import type { CodeTone } from "./types";

const typeIn = keyframes`
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0 0 0 0); }
`;

const appear = keyframes`
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: none; }
`;

const disappear = keyframes`
    to { opacity: 0; width: 0; }
`;

const blink = keyframes`
    50% { opacity: 0; }
`;

const pulse = keyframes`
    0% { box-shadow: 0 0 0 0 currentColor; }
    70% { box-shadow: 0 0 0 6px transparent; }
    100% { box-shadow: 0 0 0 0 transparent; }
`;

/** Shared delay for everything shown once the code is typed (set by CodeShowcase). */
const afterTyping = "var(--typing-end, 0ms)";

export const Window = styled.div`
    width: 100%;
    max-width: 600px;
    margin: 0 auto 32px;
    border-radius: 14px;
    overflow: hidden;
    text-align: left;
    border: 1px solid var(--border);
    background: var(--code-bg);
    backdrop-filter: blur(20px);
    box-shadow: 0 20px 40px rgba(31, 78, 121, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    [data-theme="dark"] & {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), 0 0 30px rgba(79, 129, 189, 0.15);
    }

    &:hover {
        transform: translateY(-3px);
    }
`;

export const TitleBar = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 16px;
    border-bottom: 1px solid var(--border);
    background: var(--code-bar);
`;

export const Dots = styled.span`
    display: flex;
    flex-shrink: 0;
    gap: 6px;

    span {
        width: 10px;
        height: 10px;
        border-radius: 50%;
    }
    span:nth-of-type(1) { background: #ff5f56; }
    span:nth-of-type(2) { background: #ffbd2e; }
    span:nth-of-type(3) { background: #27c93f; }
`;

export const FileName = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;

    .file-name-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    font-family: "Fira Code", "JetBrains Mono", Consolas, monospace;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--text-muted);
`;

/** "Compilando…" while typing, then "PROD READY". Both live in the HTML; CSS swaps them. */
export const StatusBadge = styled.span`
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 700;
    white-space: nowrap;
    color: var(--code-ok);
    background: var(--success-soft);
    border: 1px solid color-mix(in srgb, var(--code-ok) 35%, transparent);

    .status-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
        animation: ${pulse} 1.6s ease-out infinite;
    }

    .status-busy {
        color: var(--code-cursor);
        overflow: hidden;
        animation: ${disappear} 0s linear ${afterTyping} forwards;
    }

    .status-ready {
        opacity: 0;
        animation: ${appear} 0.3s ease-out ${afterTyping} forwards;
    }

    @media (prefers-reduced-motion: reduce) {
        .status-busy { display: none; }
        .status-ready { opacity: 1; animation: none; }
    }
`;

export const CodeBody = styled.pre`
    margin: 0;
    padding: 16px;
    font-family: "Fira Code", "JetBrains Mono", Consolas, monospace;
    font-size: 0.82rem;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--code-key);

    @media (min-width: 600px) {
        padding: 20px;
        font-size: 0.88rem;
    }
`;

export const CodeLineRow = styled.span<{ indent?: boolean }>`
    display: block;
    padding-left: ${({ indent }) => (indent ? "1.2rem" : "0")};
    clip-path: inset(0 100% 0 0);
    animation: ${typeIn} calc(var(--chars) * var(--char-ms)) steps(var(--chars)) var(--delay) forwards;

    @media (prefers-reduced-motion: reduce) {
        clip-path: none;
        animation: none;
    }
`;

const TONE_COLOR: Record<CodeTone, string> = {
    keyword: "var(--code-keyword)",
    name: "var(--code-name)",
    key: "var(--code-key)",
    string: "var(--code-string)",
    array: "var(--code-array)",
    ok: "var(--code-ok)",
    punct: "var(--code-key)",
};

export const Token = styled.span<{ tone: CodeTone }>`
    color: ${({ tone }) => TONE_COLOR[tone]};
    font-weight: ${({ tone }) => (tone === "name" ? 600 : 400)};
`;

export const Caret = styled.span`
    display: inline-block;
    width: 8px;
    height: 1.05em;
    margin-left: 4px;
    vertical-align: text-bottom;
    background: var(--code-cursor);
    opacity: 0;
    animation: ${appear} 0s linear ${afterTyping} forwards, ${blink} 1s steps(1) ${afterTyping} infinite;
`;

export const BuildResult = styled.span`
    display: block;
    margin-top: 8px;
    color: var(--code-ok);
    font-weight: 600;
    opacity: 0;
    animation: ${appear} 0.4s ease-out calc(${afterTyping} + 250ms) forwards;

    @media (prefers-reduced-motion: reduce) {
        opacity: 1;
        animation: none;
    }
`;
