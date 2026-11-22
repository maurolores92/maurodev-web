import { type FC, useRef } from "react";
import * as S from "./styled";
import { Button } from "@components/Button";
import { Container } from "@components/Container";
import { FadeIn } from "@utils/animations/FadeIn";
import { CanvasBackground } from "./CanvasBackground";
import { CodeShowcase } from "./CodeShowcase";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueueRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";

export const Hero: FC = () => {
    const heroRef = useRef<HTMLElement | null>(null);

    return (
        <S.HeroWrapper ref={heroRef}>
            <CanvasBackground parentRef={heroRef} />
            <Container>
                <S.HeroContent>
                    <ThemeRegistry>
                        {/* Status badge */}
                        <FadeIn>
                            <Box sx={{ mb: 2 }}>
                                <Chip
                                    icon={
                                        <AutoAwesomeRoundedIcon
                                            sx={{
                                                fontSize: "1rem !important",
                                                color: "#4F81BD",
                                            }}
                                        />
                                    }
                                    label="Software, IA & Automatizaciones"
                                    sx={{
                                        px: 1.5,
                                        py: 2,
                                        borderRadius: "20px",
                                        fontWeight: 600,
                                        fontSize: "0.85rem",
                                        border: (theme: any) =>
                                            theme.palette.mode === "dark"
                                                ? "1px solid rgba(79, 129, 189, 0.3)"
                                                : "1px solid rgba(31, 78, 121, 0.2)",
                                        backgroundColor: (theme: any) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(79, 129, 189, 0.12)"
                                                : "rgba(31, 78, 121, 0.08)",
                                        color: "text.primary",
                                    }}
                                />
                            </Box>
                        </FadeIn>

                        {/* Title & Headline */}
                        <FadeIn delay={0.1}>
                            <S.HeroTitle
                                style={{
                                    fontSize: "clamp(2rem, 5vw, 3.2rem)",
                                    fontWeight: 800,
                                    lineHeight: 1.2,
                                    marginBottom: "16px",
                                }}
                            >
                                Ingeniería de Software &<br />
                                <span style={{ color: "#4F81BD" }}>
                                    Soluciones con IA & Automatización
                                </span>
                            </S.HeroTitle>
                            <p
                                style={{
                                    maxWidth: "640px",
                                    margin: "0 auto 28px",
                                    fontSize: "1.05rem",
                                    lineHeight: 1.6,
                                }}
                            >
                                Desarrollamos aplicaciones web de alto rendimiento, flujos de
                                automatización de procesos y agentes inteligentes para WhatsApp
                                con tecnologías modernas y escalables.
                            </p>
                        </FadeIn>

                        {/* Interactive Code Window (Replaces personal photo) */}
                        <FadeIn delay={0.2}>
                            <CodeShowcase />
                        </FadeIn>

                        {/* CTA Buttons */}
                        <FadeIn delay={0.3}>
                            <Box
                                sx={{
                                    display: "flex",
                                    gap: 2,
                                    justifyContent: "center",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    mb: 3,
                                }}
                            >
                                <Button
                                    link="/contact"
                                    variant="contained"
                                    size="large"
                                    startIcon={<RocketLaunchRoundedIcon />}
                                >
                                    Iniciar Proyecto
                                </Button>
                                <Button
                                    link="https://github.com/maurolores92"
                                    target="_blank"
                                    variant="outlined"
                                    size="large"
                                    startIcon={<GitHubIcon />}
                                >
                                    Ver Repositorios
                                </Button>
                            </Box>
                        </FadeIn>

                        {/* Capability highlights */}
                        <FadeIn delay={0.4}>
                            <Box
                                sx={{
                                    display: "flex",
                                    gap: 1.5,
                                    justifyContent: "center",
                                    flexWrap: "wrap",
                                    mt: 1,
                                    opacity: 0.9,
                                }}
                            >
                                <Chip
                                    icon={<SpeedRoundedIcon />}
                                    label="Ultra Rendimiento"
                                    size="small"
                                    variant="outlined"
                                />
                                <Chip
                                    icon={<CloudQueueRoundedIcon />}
                                    label="Arquitectura Cloud"
                                    size="small"
                                    variant="outlined"
                                />
                                <Chip
                                    icon={<SecurityRoundedIcon />}
                                    label="Código Limpio & Tipado"
                                    size="small"
                                    variant="outlined"
                                />
                            </Box>
                        </FadeIn>
                    </ThemeRegistry>
                </S.HeroContent>
            </Container>
        </S.HeroWrapper>
    );
};
