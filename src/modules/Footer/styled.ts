import styled from "@emotion/styled";
import { Theme } from "@styles/colors";
import { MediaQuery } from "@styles/mediaQuery";

export const FooterStyled = styled.footer`
    width: 100%;
    margin-top: auto;
    position: relative;
    z-index: 10;
    
    padding: 60px 40px 30px;
    background: ${Theme.bgElement};
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.02);
    transition: background 0.3s ease, border-color 0.3s ease;

    [data-theme="dark"] & {
        background: #080D1A;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 -4px 25px rgba(0, 0, 0, 0.3);
    }

    ${MediaQuery.max("md")} {
        padding: 40px 20px 24px;
    }
`;

export const FooterContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1.5fr;
    gap: 40px;

    ${MediaQuery.max("lg")} {
        grid-template-columns: 1fr 1fr;
    }

    ${MediaQuery.max("sm")} {
        grid-template-columns: 1fr;
        gap: 32px;
    }
`;

export const FooterBottom = styled.div`
    max-width: 1200px;
    margin: 40px auto 0;
    padding-top: 24px;
    border-top: 1px solid rgba(120, 140, 160, 0.15);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;

    p {
        margin: 0;
        font-size: 0.875rem;
        color: ${Theme.textSecondary};
    }

    ${MediaQuery.max("sm")} {
        flex-direction: column;
        text-align: center;
    }
`;
