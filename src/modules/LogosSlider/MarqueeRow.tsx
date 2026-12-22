import { type FC } from "react";
import { Image } from "@static/images";
import { useDragMarquee } from "./useDragMarquee";
import type { MarqueeRowConfig } from "./types";
import * as S from "./styled";

/** The logo set is repeated so the track always covers the viewport while it loops. */
const COPIES = 3;
const COPY_INDEXES = Array.from({ length: COPIES }, (_, index) => index);

type MarqueeRowProps = Omit<MarqueeRowConfig, "id">;

export const MarqueeRow: FC<MarqueeRowProps> = ({ logos, direction, speed }) => {
    const { viewportRef, trackRef } = useDragMarquee({
        baseSpeed: speed,
        initialDirection: direction,
        copies: COPIES,
    });

    return (
        <S.Viewport ref={viewportRef}>
            <S.Track ref={trackRef}>
                {COPY_INDEXES.flatMap((copy) =>
                    logos.map((item) => (
                        <S.Logo key={`${copy}-${item.name}`} data-tooltip={item.name}>
                            <Image src={item.logo.src} width={28} height={28} alt="" draggable={false} />
                        </S.Logo>
                    ))
                )}
            </S.Track>
        </S.Viewport>
    );
};
