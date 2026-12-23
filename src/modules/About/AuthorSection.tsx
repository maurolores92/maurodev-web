import type { FC } from "react";
import { Container } from "@components/Container";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { AuthorIntro } from "./AuthorIntro";
import * as S from "./styled";

/** Standalone author card for the home page; /about/ shows it inside `About`. */
export const AuthorSection: FC = () => (
    <ThemeRegistry>
        <S.AuthorSectionStyled>
            <Container>
                <AuthorIntro />
            </Container>
        </S.AuthorSectionStyled>
    </ThemeRegistry>
);
