import { Logo } from "@components/Logo";
import * as S from "./styled";
import { Navigation } from "@components/Navigation";
import type { FC } from "react";

type HeaderProps = {
    currentPath?: string;
};

export const Header: FC<HeaderProps> = ({ currentPath }) => (
    <S.HeaderStyled>
        <Logo />
        <Navigation currentPath={currentPath} />
    </S.HeaderStyled>
);
