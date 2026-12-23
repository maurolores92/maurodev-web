import type { FC } from "react";
import * as S from "./styled";
import { Container } from "@components/Container";
import { Button } from "@components/Button";
import { FadeIn } from "@utils/animations/FadeIn";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { ArchitecturePanel } from "./ArchitecturePanel";
import { AuthorIntro } from "./AuthorIntro";
import { EngineeringPillarCard } from "./EngineeringPillarCard";
import { ENGINEERING_PILLARS } from "./data";

type AboutProps = {
    /** Hide the link to /about (when already on that page). */
    hideEcosystemLink?: boolean;
};

export const About: FC<AboutProps> = ({ hideEcosystemLink = false }) => (
    <ThemeRegistry>
        <S.AboutStyled id="especializacion" aria-labelledby="about-title">
            <Container>
                <FadeIn>
                    <AuthorIntro />
                </FadeIn>

                <FadeIn>
                    <Box sx={{ mb: 6 }}>
                        <Typography
                            component="p"
                            sx={{
                                color: "primary.main",
                                fontWeight: 700,
                                fontSize: "0.82rem",
                                textTransform: "uppercase",
                                letterSpacing: "1.8px",
                                display: "inline-block",
                                px: 1.8,
                                py: 0.6,
                                mb: 2,
                                borderRadius: "30px",
                                backgroundColor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.1),
                                border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.22)}`,
                            }}
                        >
                            Metodología & Calidad de Código
                        </Typography>
                        <Typography
                            id="about-title"
                            variant="h2"
                            sx={{ fontWeight: 800, fontSize: { xs: "2rem", sm: "2.5rem", md: "2.8rem" }, letterSpacing: "-0.8px", lineHeight: 1.25, mb: 2 }}
                        >
                            Especialización Técnica & Estándares de Calidad
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 720, fontSize: { xs: "0.98rem", md: "1.08rem" }, lineHeight: 1.7 }}
                        >
                            Creo que el software no solo debe funcionar hoy, sino ser fácil de mantener,
                            seguro y escalable mañana. Aplico estándares de desarrollo web y arquitectura
                            limpia reconocidos internacionalmente.
                        </Typography>
                    </Box>
                </FadeIn>

                <S.AboutContent>
                    <S.AboutContentText>
                        <FadeIn>
                            <Box component="ul" sx={{ display: "flex", flexDirection: "column", gap: 2.2, mb: 4, p: 0, listStyle: "none" }}>
                                {ENGINEERING_PILLARS.map((pillar) => (
                                    <EngineeringPillarCard key={pillar.title} pillar={pillar} />
                                ))}
                            </Box>

                            {!hideEcosystemLink && (
                                <Box sx={{ mt: 3 }}>
                                    <Button link="/about/" variant="outlined" endIcon={<ArrowForwardRoundedIcon />}>
                                        Conocer Más del Ecosistema Técnico
                                    </Button>
                                </Box>
                            )}
                        </FadeIn>
                    </S.AboutContentText>

                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <FadeIn delay={0.2}>
                            <ArchitecturePanel />
                        </FadeIn>
                    </Box>
                </S.AboutContent>
            </Container>
        </S.AboutStyled>
    </ThemeRegistry>
);
