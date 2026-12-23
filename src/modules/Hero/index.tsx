import { type FC, useRef } from "react";
import * as S from "./styled";
import { Button } from "@components/Button";
import { Container } from "@components/Container";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { ScrambleText } from "@utils/animations/ScrambleText";
import { CanvasBackground } from "./CanvasBackground";
import { CodeShowcase } from "./CodeShowcase";
import { useSpotlight } from "./useSpotlight";
import { HERO_BADGE, HERO_CAPABILITIES, HERO_TITLE } from "./data";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import { SOCIAL_LINKS } from "@data/site";

/**
 * Above-the-fold section. Rendered at build time and never hidden behind an entry
 * animation, so the headline is the LCP element from the first paint.
 */
export const Hero: FC = () => {
    const heroRef = useRef<HTMLElement | null>(null);
    useSpotlight(heroRef);

    return (
        <S.HeroWrapper ref={heroRef} aria-labelledby="hero-title">
            <S.HeroGrid aria-hidden="true" />
            <S.HeroSpotlight aria-hidden="true" />
            <CanvasBackground parentRef={heroRef} />
            <Container>
                <S.HeroContent>
                    <ThemeRegistry>
                        <Box sx={{ mb: 2 }}>
                            <Chip
                                icon={<HERO_BADGE.Icon sx={{ fontSize: "1rem !important", color: "secondary.main" }} />}
                                label={HERO_BADGE.label}
                                sx={{
                                    px: 1.5,
                                    py: 2,
                                    borderRadius: "20px",
                                    fontWeight: 600,
                                    fontSize: "0.85rem",
                                    border: (theme: Theme) => `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                                    backgroundColor: (theme: Theme) => alpha(theme.palette.primary.main, 0.1),
                                    color: "text.primary",
                                }}
                            />
                        </Box>

                        <S.HeroHeadline
                            id="hero-title"
                            aria-label={`${HERO_TITLE.lead} ${HERO_TITLE.highlight}`}
                        >
                            {HERO_TITLE.lead}
                            <S.HeroHighlight>
                                <ScrambleText text={HERO_TITLE.highlight} />
                            </S.HeroHighlight>
                        </S.HeroHeadline>
                        <S.HeroLead>
                            Soy Mauricio Lores. Desarrollo aplicaciones web de alto rendimiento, flujos de
                            automatización de procesos y agentes inteligentes para WhatsApp con tecnologías
                            modernas y escalables.
                        </S.HeroLead>

                        <CodeShowcase />

                        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", alignItems: "center", flexWrap: "wrap", mb: 3 }}>
                            <Button link="/contact/" variant="contained" size="large" startIcon={<RocketLaunchRoundedIcon />}>
                                Iniciar Proyecto
                            </Button>
                            <Button
                                link={SOCIAL_LINKS.github}
                                target="_blank"
                                variant="outlined"
                                size="large"
                                startIcon={<GitHubIcon />}
                            >
                                Ver Repositorios
                            </Button>
                        </Box>

                        <Box
                            component="ul"
                            aria-label="Diferenciales"
                            sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap", mt: 1, p: 0, listStyle: "none", opacity: 0.9 }}
                        >
                            {HERO_CAPABILITIES.map(({ label, Icon }) => (
                                <Chip key={label} component="li" icon={<Icon />} label={label} size="small" variant="outlined" />
                            ))}
                        </Box>
                    </ThemeRegistry>
                </S.HeroContent>
            </Container>
        </S.HeroWrapper>
    );
};
