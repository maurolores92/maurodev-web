import { type FC, useRef } from "react";
import * as S from "./styled";
import { Button } from "@components/Button";
import { Container } from "@components/Container";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { CanvasBackground } from "./CanvasBackground";
import { CodeShowcase } from "./CodeShowcase";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import { SOCIAL_LINKS } from "@data/site";

const CAPABILITIES = [
    { label: "Ultra Rendimiento", Icon: SpeedRoundedIcon },
    { label: "Arquitectura Cloud", Icon: CloudQueueRoundedIcon },
    { label: "Código Limpio & Tipado", Icon: SecurityRoundedIcon },
];

/**
 * Above-the-fold section. Rendered at build time and never hidden behind an entry
 * animation, so the headline is the LCP element from the first paint.
 */
export const Hero: FC = () => {
    const heroRef = useRef<HTMLElement | null>(null);

    return (
        <S.HeroWrapper ref={heroRef} aria-labelledby="hero-title">
            <CanvasBackground parentRef={heroRef} />
            <Container>
                <S.HeroContent>
                    <ThemeRegistry>
                        <Box sx={{ mb: 2 }}>
                            <Chip
                                icon={<AutoAwesomeRoundedIcon sx={{ fontSize: "1rem !important", color: "secondary.main" }} />}
                                label="Software, IA & Automatizaciones"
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

                        <S.HeroHeadline id="hero-title">
                            Desarrollo Full Stack &
                            <S.HeroHighlight>Soluciones con IA & Automatización</S.HeroHighlight>
                        </S.HeroHeadline>
                        <S.HeroLead>
                            Soy Mauricio Lores. Desarrollo aplicaciones web de alto rendimiento, flujos de
                            automatización de procesos y agentes inteligentes para WhatsApp con tecnologías
                            modernas y escalables.
                        </S.HeroLead>

                        <CodeShowcase />

                        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", alignItems: "center", flexWrap: "wrap", mb: 3 }}>
                            <Button link="/contact" variant="contained" size="large" startIcon={<RocketLaunchRoundedIcon />}>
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
                            {CAPABILITIES.map(({ label, Icon }) => (
                                <Chip key={label} component="li" icon={<Icon />} label={label} size="small" variant="outlined" />
                            ))}
                        </Box>
                    </ThemeRegistry>
                </S.HeroContent>
            </Container>
        </S.HeroWrapper>
    );
};
