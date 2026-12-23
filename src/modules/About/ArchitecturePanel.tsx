import type { Theme } from "@mui/material/styles";
import { type FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import ArchitectureRoundedIcon from "@mui/icons-material/ArchitectureRounded";
import IntegrationInstructionsRoundedIcon from "@mui/icons-material/IntegrationInstructionsRounded";

const metrics = [
    {
        icon: VerifiedRoundedIcon,
        value: "+4 Años",
        label: "Desarrollo de Software Full Stack",
        color: "#4F81BD",
    },
    {
        icon: SpeedRoundedIcon,
        value: "Velocidad y SEO",
        label: "Cuidados desde el Diseño",
        color: "#5BAE7E",
    },
    {
        icon: ArchitectureRoundedIcon,
        value: "Clean Code",
        label: "Arquitectura Modular & Escalable",
        color: "#E8C468",
    },
    {
        icon: IntegrationInstructionsRoundedIcon,
        value: "End-to-End",
        label: "Desde la Base de Datos hasta la UI",
        color: "#D96C6C",
    },
];

const technologies = [
    "React 18",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Astro",
    "Material-UI",
    "PostgreSQL",
    "REST & GraphQL",
];

export const ArchitecturePanel: FC = () => {
    return (
        <Box sx={{ width: "100%", maxWidth: "560px", mx: "auto" }}>
            <Card
                sx={{
                    p: { xs: 2.5, sm: 3.5 },
                    borderRadius: "16px",
                    background: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "linear-gradient(145deg, rgba(17, 24, 39, 0.95) 0%, rgba(10, 15, 29, 0.98) 100%)"
                            : "linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)",
                    border: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.1)"
                            : "1px solid rgba(0, 0, 0, 0.08)",
                    boxShadow: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "0 20px 45px rgba(0, 0, 0, 0.4)"
                            : "0 20px 40px rgba(31, 78, 121, 0.08)",
                    backdropFilter: "blur(16px)",
                }}
            >
                <CardContent sx={{ p: "0 !important" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 3 }}>
                        <ArchitectureRoundedIcon sx={{ fontSize: "1.8rem", color: "primary.main" }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "1.15rem" }}>
                            Estándares de Desarrollo & Calidad
                        </Typography>
                    </Box>

                    {/* Metrics Grid */}
                    <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
                        {metrics.map((m, idx) => (
                            <Grid
                                key={idx}
                                size={{
                                    xs: 12,
                                    sm: 6,
                                }}
                            >
                                <Box
                                    sx={{
                                        p: 2,
                                        borderRadius: "10px",
                                        bgcolor: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(255, 255, 255, 0.03)"
                                                : "rgba(0, 0, 0, 0.02)",
                                        border: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "1px solid rgba(255, 255, 255, 0.06)"
                                                : "1px solid rgba(0, 0, 0, 0.04)",
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            transform: "translateY(-2px)",
                                            borderColor: m.color,
                                        },
                                    }}
                                >
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                                        <m.icon sx={{ fontSize: "1.2rem", color: m.color }} />
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 800, fontSize: "1.2rem", color: m.color }}
                                        >
                                            {m.value}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        variant="body2"
                                        sx={{ color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.4 }}
                                    >
                                        {m.label}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Tech Pills */}
                    <Box sx={{ pt: 2, borderTop: (theme: Theme) => `1px solid ${theme.palette.divider}` }}>
                        <Typography
                            variant="caption"
                            sx={{
                                display: "block",
                                color: "text.secondary",
                                fontWeight: 600,
                                mb: 1.5,
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                            }}
                        >
                            Ecosistema de Tecnologías
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                            {technologies.map((tech) => (
                                <Chip
                                    key={tech}
                                    label={tech}
                                    size="small"
                                    sx={{
                                        borderRadius: "6px",
                                        fontWeight: 500,
                                        fontSize: "0.8rem",
                                        border: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                                : "1px solid rgba(0, 0, 0, 0.08)",
                                        bgcolor: (theme: Theme) =>
                                            theme.palette.mode === "dark"
                                                ? "rgba(255, 255, 255, 0.04)"
                                                : "rgba(0, 0, 0, 0.02)",
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};
