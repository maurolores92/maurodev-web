import type { Theme } from "@mui/material/styles";
import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";

const steps = [
    {
        number: "01",
        title: "Diagnóstico & Arquitectura",
        description:
            "Analizo tu flujo actual y defino el alcance técnico exacto. Sin sorpresas ni costos ocultos.",
        deliverables: ["Alcance detallado", "Diagrama de flujo", "Selección de stack óptimo"],
        icon: SearchRoundedIcon,
        color: "#3B82F6",
    },
    {
        number: "02",
        title: "Prototipado & MVP Ágil",
        description:
            "Creo una primera versión funcional interactiva en los primeros días para validar la solución con feedback real.",
        deliverables: ["Demo navegable", "Validación de UX", "Alineación de objetivos"],
        icon: DesignServicesRoundedIcon,
        color: "#8B5CF6",
    },
    {
        number: "03",
        title: "Desarrollo & Calidad",
        description:
            "Desarrollo con TypeScript estricto, pruebas automatizadas y estándares de código limpio para máxima durabilidad.",
        deliverables: ["Código testeado", "Seguridad & Roles", "APIs optimizadas"],
        icon: CodeRoundedIcon,
        color: "#10B981",
    },
    {
        number: "04",
        title: "Despliegue & Hand-off",
        description:
            "Lanzamiento a producción con CI/CD, métricas de rendimiento y entrega del 100% de la propiedad del código.",
        deliverables: ["Deploy en Cloud", "Documentación clara", "Soporte y capacitación"],
        icon: RocketLaunchRoundedIcon,
        color: "#F59E0B",
    },
];

export const WorkProcess: FC = () => {
    return (
        <ThemeRegistry>
            <Box
                component="section"
                id="metodologia"
                sx={{
                    py: { xs: 8, md: 12 },
                    backgroundColor: (theme: Theme) =>
                        theme.palette.mode === "dark" ? "#0A0F1D" : "#F8FAFC",
                }}
            >
                <Container maxWidth="lg">
                    {/* Header */}
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            label="Metodología Ágil"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                mb: 1.5,
                                color: "#8B5CF6",
                                bgcolor: "rgba(139, 92, 246, 0.12)",
                                border: "1px solid rgba(139, 92, 246, 0.3)",
                            }}
                        />
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "1.9rem", sm: "2.4rem", md: "2.8rem" },
                                letterSpacing: "-0.6px",
                                mb: 1.5,
                            }}
                        >
                            Cómo Trabajo: De la Idea al Despliegue
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 660, mx: "auto", fontSize: "1.02rem" }}
                        >
                            Proceso transparente, predecible y sin burocracia de agencias.
                            Comunicación directa y entregas continuas cada semana.
                        </Typography>
                    </Box>

                    {/* Steps Grid */}
                    <Grid container spacing={3}>
                        {steps.map((st) => (
                            <Grid item xs={12} sm={6} lg={3} key={st.number}>
                                <Card
                                    sx={{
                                        p: 3,
                                        height: "100%",
                                        borderRadius: 3.5,
                                        display: "flex",
                                        flexDirection: "column",
                                        border: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                                : "1px solid rgba(0, 0, 0, 0.08)",
                                        backgroundColor: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(17, 24, 39, 0.75)"
                                                : "#FFFFFF",
                                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
                                        transition: "all 0.25s ease",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            borderColor: st.color,
                                        },
                                    }}
                                >
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                                        <Box
                                            sx={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                bgcolor: `${st.color}20`,
                                                color: st.color,
                                            }}
                                        >
                                            <st.icon sx={{ fontSize: 22 }} />
                                        </Box>
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 900,
                                                color: (theme: Theme) =>
                                                    theme.palette.mode === "dark"
                                                        ? "rgba(255, 255, 255, 0.15)"
                                                        : "rgba(0, 0, 0, 0.12)",
                                                letterSpacing: -1,
                                            }}
                                        >
                                            {st.number}
                                        </Typography>
                                    </Box>

                                    <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.05rem", mb: 1 }}>
                                        {st.title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.55, mb: 2.5, flex: 1 }}>
                                        {st.description}
                                    </Typography>

                                    <Box sx={{ pt: 2, borderTop: (theme: Theme) => `1px solid ${theme.palette.divider}` }}>
                                        <Stack spacing={0.8}>
                                            {st.deliverables.map((d, dIdx) => (
                                                <Stack key={dIdx} direction="row" spacing={0.8} alignItems="center">
                                                    <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: st.color }} />
                                                    <Typography variant="caption" sx={{ fontWeight: 600, color: "text.primary" }}>
                                                        {d}
                                                    </Typography>
                                                </Stack>
                                            ))}
                                        </Stack>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};

export default WorkProcess;
