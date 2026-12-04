import styled from "@emotion/styled";
import { MediaQuery } from "@styles/mediaQuery";

export const ProjectsStyled = styled.section`
    padding: 100px 0;

    ${MediaQuery.max("md")} {
        padding: 72px 0;
    }
`;

export const ProjectHeading = styled.div`
    max-width: 640px;
    margin-bottom: 40px;

    h1,
    h2 {
        margin-bottom: 16px;
    }
`;

export const ProjectsContent = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;

    ${MediaQuery.max("lg")} {
        grid-template-columns: repeat(2, 1fr);
    }

    ${MediaQuery.max("md")} {
        grid-template-columns: 1fr;
    }
`;
