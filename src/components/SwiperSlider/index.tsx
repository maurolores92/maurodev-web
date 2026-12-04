import { Children, type FC, type ReactNode, useMemo } from "react";
import { SwiperSlide } from "swiper/react";
import type { SwiperOptions, SwiperModule } from "swiper/types";
import * as S from "./styled";

type SwiperSliderProps = {
    children: ReactNode;
    modules?: SwiperModule[];
    options: SwiperOptions;
};

/**
 * Slider based on Swiper.
 * @url https://swiperjs.com/react
 */
export const SwiperSlider: FC<SwiperSliderProps> = ({ children, options, modules }) => {
    // Hooks must run before any early return (rules of hooks).
    const slides = useMemo(
        () =>
            Children.map(children, (child, index) => (
                <SwiperSlide key={index}>{child}</SwiperSlide>
            )),
        [children]
    );

    if (!children) return null;

    return (
        <S.SwiperStyled modules={modules} slidesPerView={3} speed={4000} spaceBetween={30} {...options}>
            {slides}
        </S.SwiperStyled>
    );
};
