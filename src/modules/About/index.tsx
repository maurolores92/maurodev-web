import type { FC } from "react";
import * as S from "./styled";
import { Container } from "@components/Container";
import { Button } from "@components/Button";
import { FadeIn } from "@utils/animations/FadeIn";
import { ArchitecturePanel } from "./ArchitecturePanel";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";

type AboutProps = {
    hideExp?: boolean;
};

const engineeringPillars = [
    {
        icon: CodeRoundedIcon,
        title: "Clean Architecture & Modularidad",
        description:
            "Desacoplamiento estricto, inyección de dependencias y patrones de diseño (Domain-Driven Design) para garantizar que el código sea testeable y fácil de escalar.",
        color: "#3B82F6",
    },
    {
        icon: SpeedRoundedIcon,
        title: "Rendimiento Extremo & Core Web Vitals",
        description:
            "Tiempos de carga mínimos (< 1s), optimización de bundles, consultas SQL indexadas y uso estratégico de SSR y SSG para la mejor experiencia de usuario.",
        color: "#10B981",
    },
    {
        icon: SecurityRoundedIcon,
        title: "Seguridad Robusta & Resiliencia Cloud",
        description:
            "Validación estricta de datos con Zod, control de acceso basado en roles (RBAC), sanitización exhaustiva de inputs y contenedores Docker para producción.",
        color: "#F59E0B",
    },
    {
        icon: VerifiedRoundedIcon,
        title: "Testing, Calidad & Entrega Continua (CI/CD)",
        description:
            "Pruebas unitarias e integración, tipado estricto con TypeScript en toda la aplicación y pipelines automatizados para despliegues sin tiempo de inactividad.",
        color: "#8B5CF6",
    },
];

export const About: FC<AboutProps> = ({ hideExp }) => {
    return (
        <ThemeRegistry>
            <S.AboutStyled id="especializacion">
                <Container>
                    <FadeIn>
                        <Box sx={{ mb: 6 }}>
                            <Typography
                                component="span"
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
                                    backgroundColor: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "rgba(59, 130, 246, 0.12)"
                                            : "rgba(59, 130, 246, 0.08)",
                                    border: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "1px solid rgba(59, 130, 246, 0.25)"
                                            : "1px solid rgba(59, 130, 246, 0.2)",
                                }}
                            >
                                Metodología & Calidad de Código
                            </Typography>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    fontSize: { xs: "2rem", sm: "2.5rem", md: "2.8rem" },
                                    letterSpacing: "-0.8px",
                                    lineHeight: 1.25,
                                    mb: 2,
                                }}
                            >
                                Especialización Técnica & Estándares de Calidad
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{
                                    color: "text.secondary",
                                    maxWidth: 720,
                                    fontSize: { xs: "0.98rem", md: "1.08rem" },
                                    lineHeight: 1.7,
                                }}
                            >
                                Creemos que el software no solo debe funcionar hoy, sino ser fácil de mantener, seguro y
                                escalable mañana. Aplicamos estándares de desarrollo web y arquitectura limpia reconocidos internacionalmente.
                            </Typography>
                        </Box>
                    </FadeIn>

                    <S.AboutContent>
                        {/* Left column: 4 Engineering Pillars */}
                        <S.AboutContentText>
                            <FadeIn>
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2.2,
                                        mb: 4,
                                    }}
                                >
                                    {engineeringPillars.map((pillar, idx) => (
                                        <Card
                                            key={idx}
                                            sx={{
                                                borderRadius: "14px",
                                                border: (theme: any) =>
                                                    theme.palette.mode === "dark"
                                                        ? "1px solid rgba(255, 255, 255, 0.08)"
                                                        : "1px solid rgba(0, 0, 0, 0.06)",
                                                bgcolor: (theme: any) =>
                                                    theme.palette.mode === "dark"
                                                        ? "rgba(17, 24, 39, 0.6)"
                                                        : "rgba(255, 255, 255, 0.8)",
                                                backdropFilter: "blur(10px)",
                                                transition: "all 0.25s ease",
                                                "&:hover": {
                                                    borderColor: pillar.color,
                                                    transform: "translateX(6px)",
                                                    boxShadow: `0 8px 24px ${pillar.color}20`,
                                                },
                                            }}
                                        >
                                            <CardContent sx={{ p: "18px !important" }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1.5,
                                                        mb: 1,
                                                    }}
                                                >
                                                    <Box
                                                        sx={{
                                                            width: 36,
                                                            height: 36,
                                                            borderRadius: "8px",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            backgroundColor: `${pillar.color}15`,
                                                            color: pillar.color,
                                                        }}
                                                    >
                                                        <pillar.icon sx={{ fontSize: "1.3rem" }} />
                                                    </Box>
                                                    <Typography
                                                        variant="subtitle1"
                                                        sx={{
                                                            fontWeight: 700,
                                                            fontSize: "1.02rem",
                                                        }}
                                                    >
                                                        {pillar.title}
                                                    </Typography>
                                                </Box>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        color: "text.secondary",
                                                        lineHeight: 1.55,
                                                        fontSize: "0.88rem",
                                                        pl: "48px",
                                                    }}
                                                >
                                                    {pillar.description}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </Box>

                                {!hideExp && (
                                    <Box sx={{ mt: 3 }}>
                                        <Button
                                            link="/about"
                                            variant="outlined"
                                            endIcon={<ArrowForwardRoundedIcon />}
                                        >
                                            Conocer Más del Ecosistema Técnico
                                        </Button>
                                    </Box>
                                )}
                            </FadeIn>
                        </S.AboutContentText>

                        {/* Right column: Interactive Architecture Panel */}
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
};
