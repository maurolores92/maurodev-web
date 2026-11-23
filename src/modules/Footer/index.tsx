import { type FC } from "react";
import * as S from "./styled";
import { Logo } from "@components/Logo";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";

export const Footer: FC = () => {
    return (
        <ThemeRegistry>
            <S.FooterStyled>
                <S.FooterContainer>
                    {/* Columna 1: Identidad y Servicios */}
                    <Box sx={{ pr: { md: 4 } }}>
                        <Box sx={{ mb: 2 }}>
                            <Logo />
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{
                                color: "text.secondary",
                                lineHeight: 1.7,
                                mb: 2.5,
                                maxWidth: "380px",
                            }}
                        >
                            Desarrollo de software, automatizaciones de procesos,
                            agentes de WhatsApp con IA y aplicaciones web escalables
                            con arquitecturas modernas y alto rendimiento.
                        </Typography>
                        <Chip
                            label="Disponible para proyectos y consultoría"
                            size="small"
                            sx={{
                                fontWeight: 600,
                                fontSize: "0.75rem",
                                bgcolor: "rgba(91, 174, 126, 0.15)",
                                color: "#5BAE7E",
                                border: "1px solid rgba(91, 174, 126, 0.3)",
                            }}
                        />
                    </Box>

                    {/* Columna 2: Navegación Rápida */}
                    <Box>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: "text.primary",
                                letterSpacing: "0.02em",
                            }}
                        >
                            Navegación
                        </Typography>
                        <Box
                            component="ul"
                            sx={{
                                listStyle: "none",
                                p: 0,
                                m: 0,
                                display: "flex",
                                flexDirection: "column",
                                gap: 1.2,
                            }}
                        >
                            {[
                                { title: "Inicio", path: "/" },
                                { title: "Soluciones & Stack", path: "/about" },
                                { title: "Proyectos", path: "/projects" },
                                { title: "Preguntas Frecuentes", path: "/faq" },
                                { title: "Contacto", path: "/contact" },
                            ].map((item) => (
                                <Box
                                    key={item.path}
                                    component="li"
                                    sx={{ display: "flex", alignItems: "center" }}
                                >
                                    <Box
                                        component="a"
                                        href={item.path}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.8,
                                            color: "text.secondary",
                                            textDecoration: "none",
                                            fontSize: "0.9rem",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                color: "primary.main",
                                                transform: "translateX(4px)",
                                            },
                                        }}
                                    >
                                        <ArrowForwardIosRoundedIcon
                                            sx={{ fontSize: "0.7rem", opacity: 0.7 }}
                                        />
                                        {item.title}
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    {/* Columna 3: Contacto & Redes */}
                    <Box>
                        <Typography
                            variant="subtitle1"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: "text.primary",
                                letterSpacing: "0.02em",
                            }}
                        >
                            Contacto Directo
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2, mb: 2 }}>
                            <Box
                                component="a"
                                href="mailto:mauricioloresdev@gmail.com"
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    color: "text.secondary",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    "&:hover": { color: "primary.main" },
                                }}
                            >
                                <EmailRoundedIcon sx={{ fontSize: "1.1rem" }} />
                                mauricioloresdev@gmail.com
                            </Box>
                            <Box
                                component="a"
                                href="tel:+541126882173"
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    color: "text.secondary",
                                    textDecoration: "none",
                                    fontSize: "0.9rem",
                                    "&:hover": { color: "primary.main" },
                                }}
                            >
                                <PhoneRoundedIcon sx={{ fontSize: "1.1rem" }} />
                                +54 11 2688 2173
                            </Box>
                        </Box>

                        <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton
                                component="a"
                                href="https://github.com/maurolores92"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                sx={{
                                    border: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "1px solid rgba(255, 255, 255, 0.1)"
                                            : "1px solid rgba(0, 0, 0, 0.08)",
                                    color: "text.primary",
                                    "&:hover": { bgcolor: "primary.main", color: "#fff" },
                                }}
                            >
                                <GitHubIcon sx={{ fontSize: "1.2rem" }} />
                            </IconButton>
                            <IconButton
                                component="a"
                                href="https://www.linkedin.com/in/maurolores92/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                sx={{
                                    border: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "1px solid rgba(255, 255, 255, 0.1)"
                                            : "1px solid rgba(0, 0, 0, 0.08)",
                                    color: "text.primary",
                                    "&:hover": { bgcolor: "primary.main", color: "#fff" },
                                }}
                            >
                                <LinkedInIcon sx={{ fontSize: "1.2rem" }} />
                            </IconButton>
                        </Box>
                    </Box>
                </S.FooterContainer>

                <S.FooterBottom>
                    <p>© 2026 MauroDev — Desarrollo de Software & IA. Todos los derechos reservados.</p>
                    <p style={{ opacity: 0.8 }}>Diseñado y desarrollado con Astro, React y Material-UI.</p>
                </S.FooterBottom>
            </S.FooterStyled>
        </ThemeRegistry>
    );
};
