import styled from "@emotion/styled";
import { MediaQuery } from "@styles/mediaQuery";

export const HeaderStyled = styled.header`
    width: 100%;
    position: sticky;
    top: 0;
    left: 0;
    z-index: 1100;
    
    padding: 14px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;

    /* Glassmorphism Effect */
    background: rgba(255, 255, 255, 0.82);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
    transition: background 0.3s ease, border-color 0.3s ease;

    [data-theme="dark"] & {
        background: rgba(10, 15, 29, 0.82);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 4px 25px rgba(0, 0, 0, 0.35);
    }

    ${MediaQuery.max("md")} {
        padding: 12px 20px;
    }
`;
