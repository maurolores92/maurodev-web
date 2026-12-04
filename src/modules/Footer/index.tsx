import { type FC } from "react";
import * as S from "./styled";
import { Logo } from "@components/Logo";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { NAV_LINKS } from "@components/Navigation/navLinks";
import { SITE } from "@data/site";
import { FooterColumnTitle } from "./FooterColumnTitle";
import { FooterContact } from "./FooterContact";

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: FC = () => (
    <ThemeRegistry>
        <S.FooterStyled>
            <S.FooterContainer>
                <Box sx={{ pr: { md: 4 } }}>
                    <Box sx={{ mb: 2 }}>
                        <Logo />
                    </Box>
                    <Typography
                        variant="body2"
                        sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2.5, maxWidth: "380px" }}
                    >
                        Desarrollo software a medida, automatizaciones de procesos, agentes de
                        WhatsApp con IA y aplicaciones web escalables con arquitecturas modernas.
                    </Typography>
                    <Chip
                        label="Disponible para proyectos y consultoría"
                        size="small"
                        sx={{
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            bgcolor: (theme: Theme) => alpha(theme.palette.success.main, 0.15),
                            color: "success.main",
                            border: (theme: Theme) =>
                                `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                        }}
                    />
                </Box>

                <Box component="nav" aria-label="Navegación del pie de página">
                    <FooterColumnTitle>Navegación</FooterColumnTitle>
                    <Box
                        component="ul"
                        sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1.2 }}
                    >
                        {NAV_LINKS.map((item) => (
                            <Box key={item.path} component="li" sx={{ display: "flex", alignItems: "center" }}>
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
                                        transition: "color 0.2s ease, transform 0.2s ease",
                                        "&:hover": { color: "primary.main", transform: "translateX(4px)" },
                                    }}
                                >
                                    <ArrowForwardIosRoundedIcon aria-hidden="true" sx={{ fontSize: "0.7rem", opacity: 0.7 }} />
                                    {item.title}
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>

                <FooterContact />
            </S.FooterContainer>

            <S.FooterBottom>
                <p>
                    © {CURRENT_YEAR} {SITE.name} — {SITE.author.name}. Todos los derechos reservados.
                </p>
                <p style={{ opacity: 0.8 }}>Diseñado y desarrollado con Astro, React y Material-UI.</p>
            </S.FooterBottom>
        </S.FooterStyled>
    </ThemeRegistry>
);
