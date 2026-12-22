import { type FC } from "react";
import { Container } from "@components/Container";
import { FadeIn } from "@utils/animations/FadeIn";
import { MarqueeRow } from "./MarqueeRow";
import { useLogoTooltip } from "./useLogoTooltip";
import { LOGOS_HINT, LOGOS_TITLE, MARQUEE_ROWS } from "./data";
import * as S from "./styled";

const ALL_LOGOS = MARQUEE_ROWS.flatMap((row) => row.logos);

export const LogosSlider: FC = () => {
    const { rowsRef, tooltipRef } = useLogoTooltip();

    return (
        <S.LogosSliderStyled aria-labelledby="logos-title">
            <Container>
                <FadeIn>
                    <h2 id="logos-title">{LOGOS_TITLE}</h2>
                    <S.Hint aria-hidden="true">{LOGOS_HINT}</S.Hint>
                </FadeIn>
            </Container>

            {/* Screen readers get a plain list instead of the moving rows. */}
            <ul className="visually-hidden">
                {ALL_LOGOS.map((item) => (
                    <li key={item.name}>{item.name}</li>
                ))}
            </ul>

            <S.Rows ref={rowsRef} aria-hidden="true">
                {MARQUEE_ROWS.map(({ id, ...row }) => (
                    <MarqueeRow key={id} {...row} />
                ))}
                <S.Tooltip ref={tooltipRef} />
            </S.Rows>
        </S.LogosSliderStyled>
    );
};
