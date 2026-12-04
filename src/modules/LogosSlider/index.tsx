import { type FC } from "react";
import { Autoplay } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";
import { Image } from "@static/images";
import { Container } from "@components/Container";
import { SwiperSlider } from "@components/SwiperSlider";
import { FadeIn } from "@utils/animations/FadeIn";
import * as S from "./styled";
import { LogosSliderData, LogosSliderData2, type TechLogo } from "./data";

const SLIDER_OPTIONS: SwiperOptions = {
    slidesPerView: "auto",
    loop: true,
    freeMode: true,
    autoplay: { delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true },
};

const renderLogos = (logos: TechLogo[]) =>
    logos.map((item) => (
        <S.Logo key={item.name} title={item.name}>
            <Image src={item.logo.src} width={40} height={40} alt={item.name} />
        </S.Logo>
    ));

export const LogosSlider: FC = () => (
    <S.LogosSliderStyled aria-labelledby="logos-title">
        <Container>
            <FadeIn>
                <h2 id="logos-title">Tecnologías y Herramientas</h2>
            </FadeIn>
        </Container>

        {/* Screen readers get a plain list instead of two infinite carousels. */}
        <ul className="visually-hidden">
            {[...LogosSliderData, ...LogosSliderData2].map((item) => (
                <li key={item.name}>{item.name}</li>
            ))}
        </ul>

        <div aria-hidden="true">
            <SwiperSlider modules={[Autoplay]} options={SLIDER_OPTIONS}>
                {renderLogos(LogosSliderData)}
            </SwiperSlider>
            <SwiperSlider modules={[Autoplay]} options={SLIDER_OPTIONS}>
                {renderLogos(LogosSliderData2)}
            </SwiperSlider>
        </div>
    </S.LogosSliderStyled>
);
