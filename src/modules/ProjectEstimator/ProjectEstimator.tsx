import { useState, useMemo, type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Checkbox from "@mui/material/Checkbox";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { PROJECT_TYPES, FEATURE_OPTIONS } from "./data";
import { WHATSAPP_NUMBER } from "@modules/ChatBot/chatbotData";

const getTypeIcon = (icon: string) => {
    switch (icon) {
        case "whatsapp":
            return <WhatsAppIcon sx={{ fontSize: 28, color: "#22C55E" }} />;
        case "bolt":
            return <BoltRoundedIcon sx={{ fontSize: 28, color: "#F59E0B" }} />;
        case "globe":
            return <LanguageRoundedIcon sx={{ fontSize: 28, color: "#06B6D4" }} />;
        default:
            return <RocketLaunchRoundedIcon sx={{ fontSize: 28, color: "#3B82F6" }} />;
    }
};

export const ProjectEstimator: FC = () => {
    const [selectedTypeId, setSelectedTypeId] = useState<string>("saas");
    const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
        "auth_rbac",
        "crm_integration",
    ]);

    const activeType = useMemo(
        () => PROJECT_TYPES.find((t) => t.id === selectedTypeId) || PROJECT_TYPES[0],
        [selectedTypeId]
    );

    const totalWeeks = useMemo(() => {
        const featuresTime = selectedFeatureIds.reduce((acc, featId) => {
            const feat = FEATURE_OPTIONS.find((f) => f.id === featId);
            return acc + (feat ? feat.addedWeeks : 0);
        }, 0);
        return Math.max(1, Math.round((activeType.baseWeeks + featuresTime) * 10) / 10);
    }, [activeType, selectedFeatureIds]);

    const toggleFeature = (featId: string) => {
        setSelectedFeatureIds((prev) =>
            prev.includes(featId) ? prev.filter((id) => id !== featId) : [...prev, featId]
        );
    };

    const whatsAppUrl = useMemo(() => {
        const featureNames = selectedFeatureIds
            .map((id) => FEATURE_OPTIONS.find((f) => f.id === id)?.label)
            .filter(Boolean)
            .join(", ");

        const msg = `Hola MauroDev! Usé la calculadora de la web para estimar un proyecto:
- Tipo: ${activeType.title}
- Módulos requeridos: ${featureNames || "Configuración base"}
- Tiempo aproximado calculado: ~${totalWeeks} semanas.
¿Podemos coordinar para revisar la propuesta?`;

        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }, [activeType, selectedFeatureIds, totalWeeks]);

    return (
        <ThemeRegistry>
            <Box
                component="section"
                id="estimador"
                sx={{
                    py: { xs: 8, md: 12 },
                    backgroundColor: (theme: any) =>
                        theme.palette.mode === "dark" ? "#0A0F1D" : "#F8FAFC",
                }}
            >
                <Container maxWidth="lg">
                    {/* Header */}
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            label="Cotizador & Planificación"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                mb: 1.5,
                                color: "#10B981",
                                bgcolor: "rgba(16, 185, 129, 0.12)",
                                border: "1px solid rgba(16, 185, 129, 0.3)",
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
                            Calcula el Alcance de tu Proyecto
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 650, mx: "auto", fontSize: "1.02rem" }}
                        >
                            Selecciona la solución que necesitas y los módulos adicionales para obtener
                            una estimación de tiempos y la arquitectura tecnológica recomendada.
                        </Typography>
                    </Box>

                    {/* Step 1: Project Type Selection */}
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: "text.primary" }}>
                        Paso 1: Selecciona el tipo de solución
                    </Typography>
                    <Grid container spacing={2} sx={{ mb: 4 }}>
                        {PROJECT_TYPES.map((type) => {
                            const isSelected = selectedTypeId === type.id;
                            return (
                                <Grid item xs={12} sm={6} md={3} key={type.id}>
                                    <Card
                                        onClick={() => setSelectedTypeId(type.id)}
                                        sx={{
                                            p: 2.5,
                                            height: "100%",
                                            cursor: "pointer",
                                            borderRadius: 3,
                                            border: (theme: any) =>
                                                isSelected
                                                    ? "2px solid #3B82F6"
                                                    : theme.palette.mode === "dark"
                                                    ? "1px solid rgba(255, 255, 255, 0.08)"
                                                    : "1px solid rgba(0, 0, 0, 0.08)",
                                            backgroundColor: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? isSelected
                                                        ? "rgba(59, 130, 246, 0.12)"
                                                        : "rgba(17, 24, 39, 0.7)"
                                                    : isSelected
                                                    ? "rgba(59, 130, 246, 0.06)"
                                                    : "#FFFFFF",
                                            transition: "all 0.2s ease",
                                            "&:hover": { transform: "translateY(-3px)" },
                                        }}
                                    >
                                        <Box sx={{ mb: 1.5 }}>{getTypeIcon(type.icon)}</Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5, fontSize: "0.98rem" }}>
                                            {type.title}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.4, display: "block" }}>
                                            {type.subtitle}
                                        </Typography>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>

                    {/* Step 2 & Summary Grid */}
                    <Grid container spacing={4}>
                        {/* Features Selection */}
                        <Grid item xs={12} md={7}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: "text.primary" }}>
                                Paso 2: Módulos & requerimientos específicos
                            </Typography>
                            <Stack spacing={1.5}>
                                {FEATURE_OPTIONS.map((feat) => {
                                    const isChecked = selectedFeatureIds.includes(feat.id);
                                    return (
                                        <Box
                                            key={feat.id}
                                            onClick={() => toggleFeature(feat.id)}
                                            sx={{
                                                p: 1.8,
                                                borderRadius: 2.5,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "flex-start",
                                                gap: 1.5,
                                                border: (theme: any) =>
                                                    isChecked
                                                        ? "1px solid #3B82F6"
                                                        : theme.palette.mode === "dark"
                                                        ? "1px solid rgba(255, 255, 255, 0.06)"
                                                        : "1px solid rgba(0, 0, 0, 0.06)",
                                                backgroundColor: (theme: any) =>
                                                    theme.palette.mode === "dark"
                                                        ? isChecked
                                                            ? "rgba(59, 130, 246, 0.08)"
                                                            : "rgba(17, 24, 39, 0.4)"
                                                        : isChecked
                                                        ? "rgba(59, 130, 246, 0.04)"
                                                        : "#FFFFFF",
                                                transition: "all 0.15s ease",
                                            }}
                                        >
                                            <Checkbox checked={isChecked} color="primary" sx={{ p: 0, mt: 0.2 }} />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>
                                                    {feat.label}
                                                </Typography>
                                                <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 0.3 }}>
                                                    {feat.description}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </Stack>
                        </Grid>

                        {/* Live Estimation Card */}
                        <Grid item xs={12} md={5}>
                            <Card
                                sx={{
                                    p: 3.5,
                                    borderRadius: 3.5,
                                    background: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "linear-gradient(145deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                                            : "linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)",
                                    border: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "1px solid rgba(59, 130, 246, 0.3)"
                                            : "1px solid rgba(31, 78, 121, 0.2)",
                                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.15)",
                                }}
                            >
                                <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.2 }}>
                                    Resumen Estimado
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5, mb: 2 }}>
                                    {activeType.title}
                                </Typography>

                                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
                                    <AccessTimeRoundedIcon sx={{ color: "#10B981", fontSize: 26 }} />
                                    <Box>
                                        <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
                                            Tiempo Estimado de Entrega
                                        </Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 800, color: "#10B981" }}>
                                            ~{totalWeeks} {totalWeeks === 1 ? "Semana" : "Semanas"}
                                        </Typography>
                                    </Box>
                                </Stack>

                                <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary", display: "block", mb: 1 }}>
                                    Stack Tecnológico Recomendado:
                                </Typography>
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3.5 }}>
                                    {activeType.recommendedStack.map((tech) => (
                                        <Chip
                                            key={tech}
                                            label={tech}
                                            size="small"
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: "0.74rem",
                                                bgcolor: (theme: any) =>
                                                    theme.palette.mode === "dark"
                                                        ? "rgba(255, 255, 255, 0.08)"
                                                        : "rgba(0, 0, 0, 0.06)",
                                            }}
                                        />
                                    ))}
                                </Box>

                                <Button
                                    component="a"
                                    href={whatsAppUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    startIcon={<WhatsAppIcon />}
                                    sx={{
                                        py: 1.4,
                                        borderRadius: 2.5,
                                        fontWeight: 700,
                                        fontSize: "0.95rem",
                                        background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                                        boxShadow: "0 4px 16px rgba(16, 185, 129, 0.35)",
                                        "&:hover": {
                                            boxShadow: "0 6px 22px rgba(16, 185, 129, 0.5)",
                                        },
                                    }}
                                >
                                    Cotizar Configuración por WhatsApp
                                </Button>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};

export default ProjectEstimator;
