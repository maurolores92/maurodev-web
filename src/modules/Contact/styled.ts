import { Container } from "@components/Container";
import styled from "@emotion/styled";
import { Theme } from "@styles/colors";
import { MediaQuery } from "@styles/mediaQuery";

export const ContactStyled = styled.section`
    background: ${Theme.bgElement};
    padding: 100px 0;

    ${MediaQuery.max("md")} {
        padding: 72px 0;
    }
`;

export const ContactTitle = styled.h2`
    margin-bottom: 48px;
    text-align: center;
`;

export const ContainerStyled = styled(Container)`
    ${MediaQuery.min("xxxl")} {
        max-width: 920px;
    }
`;
