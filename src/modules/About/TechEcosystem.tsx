import { type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { alpha, type Theme } from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { Button } from "@components/Button";
import { TechCard } from "./TechCard";
import { TECH_STACK } from "./techStack";

export const TechEcosystem: FC = () => (
    <ThemeRegistry>
        <Box
            component="section"
            aria-labelledby="tech-ecosystem-title"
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
                        component="p"
                        sx={{
                            color: "primary.main",
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            textTransform: "uppercase",
                            letterSpacing: "1.5px",
                            mb: 1,
                        }}
                    >
                        Stack & Capacidades Técnicas
                    </Typography>
                    <Typography
                        id="tech-ecosystem-title"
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

                <Grid container spacing={3} component="ul" sx={{ listStyle: "none", p: 0 }}>
                    {TECH_STACK.map((tech) => (
                        <Grid
                            key={tech.name}
                            component="li"
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                        >
                            <TechCard tech={tech} />
                        </Grid>
                    ))}
                </Grid>

                <Box
                    sx={{
                        mt: 8,
                        p: { xs: 3, md: 4 },
                        borderRadius: "16px",
                        textAlign: "center",
                        background: (theme: Theme) =>
                            `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.07)} 0%, ${alpha(theme.palette.background.paper, 0.6)} 100%)`,
                        border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.22)}`,
                    }}
                >
                    <Typography component="p" variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        ¿Quieres ver casos reales y proyectos en producción?
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 3, maxWidth: 520, mx: "auto" }}>
                        Explora las soluciones que implementé con arquitecturas limpias, alto rendimiento y diseño
                        centrado en el usuario.
                    </Typography>
                    <Button link="/projects/" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
                        Ver Portafolio de Proyectos
                    </Button>
                </Box>
            </Container>
        </Box>
    </ThemeRegistry>
);
