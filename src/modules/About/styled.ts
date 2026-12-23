import styled from "@emotion/styled";
import { Theme } from "@styles/colors";
import { MediaQuery } from "@styles/mediaQuery";

export const AboutStyled = styled.section`
    background: ${Theme.bgElement};
    padding: 100px 0;

    ${MediaQuery.max("lg")} {
        padding: 50px 0;
    }
`;

export const AuthorSectionStyled = styled.section`
    background: ${Theme.bgElement};
    padding: 50px 0;
`;

export const AboutContent = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;

    ${MediaQuery.max("lg")} {
        grid-template-columns: 1fr;
    }
`;

export const AboutContentText = styled.div`
    ${MediaQuery.min("lg")} {
        margin-top: 50px;
    }

    ${MediaQuery.max("lg")} {
        order: 2;
    }
`;
