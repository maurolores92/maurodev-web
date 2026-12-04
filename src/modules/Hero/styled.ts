import styled from "@emotion/styled";

export const HeroWrapper = styled.section`
    position: relative;
    overflow: hidden;
    min-height: 780px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 90px 0;
    text-align: center;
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

    max-width: 650px;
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

export const HeroHighlight = styled.span`
    display: block;
    color: #1f4e79;

    [data-theme="dark"] & {
        color: #4f81bd;
    }
`;

export const HeroLead = styled.p`
    max-width: 640px;
    margin: 0 auto 28px;
    font-size: 1.05rem;
    line-height: 1.6;
`;
