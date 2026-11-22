import { type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { Button } from "@components/Button";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";

interface TechItem {
    name: string;
    exp: string;
    category: string;
    bgText: string;
    url: string;
}

const TECH_LIST: TechItem[] = [
    { name: "React", exp: "3.5+ años", category: "Frontend", bgText: "REACT", url: "https://react.dev/" },
    { name: "TypeScript", exp: "3+ años", category: "Lenguaje", bgText: "TS", url: "https://www.typescriptlang.org/" },
    { name: "Next.js", exp: "3.5+ años", category: "Full Stack", bgText: "NEXT", url: "https://nextjs.org/" },
    { name: "NestJS", exp: "2+ años", category: "Backend", bgText: "NEST", url: "https://docs.nestjs.com/" },
    { name: "Node.js", exp: "3.5+ años", category: "Backend", bgText: "NODE", url: "https://nodejs.org/" },
    { name: "n8n & Workflows", exp: "2+ años", category: "Automatización", bgText: "N8N", url: "https://n8n.io/" },
    { name: "OpenAI & IA APIs", exp: "2+ años", category: "IA Generativa", bgText: "AI", url: "https://openai.com/" },
    { name: "PostgreSQL & SQL", exp: "3+ años", category: "Database", bgText: "SQL", url: "https://www.postgresql.org/" },
    { name: "Astro.js", exp: "1.5+ años", category: "SSG / Web", bgText: "ASTRO", url: "https://docs.astro.build/" },
    { name: "Material-UI (MUI)", exp: "3+ años", category: "Design System", bgText: "MUI", url: "https://mui.com/" },
    { name: "WordPress & Headless", exp: "4+ años", category: "CMS", bgText: "WP", url: "https://developer.wordpress.org/" },
    { name: "Core Web Vitals & SEO", exp: "3+ años", category: "Performance", bgText: "PERF", url: "https://support.google.com/analytics/" },
];

export const TechEcosystem: FC = () => {
    return (
        <ThemeRegistry>
            <Box
                component="section"
                sx={{
                    py: { xs: 8, md: 12 },
                    backgroundColor: "background.default",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
                        <Typography
                            component="span"
                            sx={{
                                color: "primary.main",
                                fontWeight: 600,
                                fontSize: "0.875rem",
                                textTransform: "uppercase",
                                letterSpacing: "1.5px",
                                display: "block",
                                mb: 1,
                            }}
                        >
                            Stack & Capacidades Técnicas
                        </Typography>
                        <Typography
                            variant="h3"
                            component="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "1.875rem", md: "2.5rem" },
                                letterSpacing: "-0.5px",
                                mb: 2,
                            }}
                        >
                            Ecosistema Tecnológico de Producción
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                color: "text.secondary",
                                maxWidth: 640,
                                mx: "auto",
                                fontSize: { xs: "0.95rem", md: "1.05rem" },
                            }}
                        >
                            Herramientas modernas, frameworks robustos y estándares de calidad para crear arquitecturas
                            escalables, seguras y de alto impacto comercial.
                        </Typography>
                    </Box>

                    <Grid container spacing={3}>
                        {TECH_LIST.map((tech) => (
                            <Grid item xs={12} sm={6} md={3} key={tech.name}>
                                <Card
                                    component="a"
                                    href={tech.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={{
                                        display: "block",
                                        textDecoration: "none",
                                        height: "100%",
                                        position: "relative",
                                        overflow: "hidden",
                                        borderRadius: "14px",
                                        border: (theme: any) =>
                                            `1px solid ${
                                                theme.palette.mode === "dark"
                                                    ? "rgba(255, 255, 255, 0.08)"
                                                    : "rgba(0, 0, 0, 0.06)"
                                            }`,
                                        backgroundColor: (theme: any) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(255, 255, 255, 0.02)"
                                                : "rgba(255, 255, 255, 0.8)",
                                        backdropFilter: "blur(12px)",
                                        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            borderColor: "primary.main",
                                            boxShadow: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? "0 12px 30px rgba(0, 0, 0, 0.4)"
                                                    : "0 12px 30px rgba(79, 163, 247, 0.15)",
                                            "& .tech-bg-text": {
                                                opacity: 0.12,
                                                transform: "scale(1.05)",
                                            },
                                            "& .open-icon": {
                                                opacity: 1,
                                                transform: "translate(2px, -2px)",
                                            },
                                        },
                                    }}
                                >
                                    {/* Background decorative watermark */}
                                    <Box
                                        className="tech-bg-text"
                                        sx={{
                                            position: "absolute",
                                            top: 0,
                                            right: -10,
                                            fontSize: "4.5rem",
                                            fontWeight: 900,
                                            lineHeight: 1,
                                            letterSpacing: "-2px",
                                            color: "primary.main",
                                            opacity: 0.05,
                                            pointerEvents: "none",
                                            userSelect: "none",
                                            transition: "opacity 0.25s ease, transform 0.25s ease",
                                        }}
                                    >
                                        {tech.bgText}
                                    </Box>

                                    <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
                                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                                            <Chip
                                                label={tech.category}
                                                size="small"
                                                sx={{
                                                    fontSize: "0.72rem",
                                                    fontWeight: 600,
                                                    borderRadius: "6px",
                                                    backgroundColor: (theme: any) =>
                                                        theme.palette.mode === "dark"
                                                            ? "rgba(79, 163, 247, 0.12)"
                                                            : "rgba(79, 163, 247, 0.08)",
                                                    color: "primary.main",
                                                }}
                                            />
                                            <OpenInNewRoundedIcon
                                                className="open-icon"
                                                sx={{
                                                    fontSize: "0.95rem",
                                                    color: "text.secondary",
                                                    opacity: 0.4,
                                                    transition: "opacity 0.2s ease, transform 0.2s ease",
                                                }}
                                            />
                                        </Box>

                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: "1.05rem",
                                                color: "text.primary",
                                                mb: 0.5,
                                            }}
                                        >
                                            {tech.name}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: "0.85rem",
                                            }}
                                        >
                                            Experiencia comprobada: <strong>{tech.exp}</strong>
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Bottom CTA to Projects */}
                    <Box
                        sx={{
                            mt: 8,
                            p: { xs: 3, md: 4 },
                            borderRadius: "16px",
                            textAlign: "center",
                            background: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "linear-gradient(135deg, rgba(79, 163, 247, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%)"
                                    : "linear-gradient(135deg, rgba(79, 163, 247, 0.06) 0%, rgba(240, 244, 248, 0.8) 100%)",
                            border: (theme: any) =>
                                `1px solid ${
                                    theme.palette.mode === "dark"
                                        ? "rgba(79, 163, 247, 0.2)"
                                        : "rgba(79, 163, 247, 0.25)"
                                }`,
                        }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                            ¿Quieres ver casos reales y proyectos en producción?
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3, maxWidth: 520, mx: "auto" }}>
                            Explora nuestras soluciones implementadas con arquitecturas limpias, alto rendimiento y diseño centrado en el usuario.
                        </Typography>
                        <Button
                            link="/projects"
                            variant="contained"
                            endIcon={<ArrowForwardRoundedIcon />}
                            size="medium"
                        >
                            Ver Portafolio de Proyectos
                        </Button>
                    </Box>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};
