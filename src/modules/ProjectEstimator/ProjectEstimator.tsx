import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { ProjectTypeSelector } from "./ProjectTypeSelector";
import { FeatureChecklist } from "./FeatureChecklist";
import { EstimateSummary } from "./EstimateSummary";
import { useProjectEstimate } from "./useProjectEstimate";

export const ProjectEstimator: FC = () => {
    const {
        activeType,
        selectedTypeId,
        setSelectedTypeId,
        selectedFeatureIds,
        toggleFeature,
        totalWeeks,
        whatsAppUrl,
    } = useProjectEstimate();

    return (
        <ThemeRegistry>
            <Box
                component="section"
                id="estimador"
                aria-labelledby="estimator-title"
                sx={{ py: { xs: 8, md: 12 }, backgroundColor: "background.default" }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            label="Cotizador & Planificación"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                mb: 1.5,
                                color: "success.main",
                                bgcolor: (theme: Theme) => alpha(theme.palette.success.main, 0.12),
                                border: (theme: Theme) => `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
                            }}
                        />
                        <Typography
                            id="estimator-title"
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
                            Selecciona la solución que necesitas y los módulos adicionales para obtener una estimación
                            de tiempos y la arquitectura tecnológica recomendada.
                        </Typography>
                    </Box>

                    <Typography
                        id="estimator-step-1"
                        component="p"
                        variant="subtitle2"
                        sx={{ fontWeight: 700, mb: 2, color: "text.primary" }}
                    >
                        Paso 1: Selecciona el tipo de solución
                    </Typography>
                    <ProjectTypeSelector selectedTypeId={selectedTypeId} onSelect={setSelectedTypeId} />

                    <Grid container spacing={4}>
                        <Grid
                            size={{
                                xs: 12,
                                md: 7,
                            }}
                        >
                            <FeatureChecklist selectedFeatureIds={selectedFeatureIds} onToggle={toggleFeature} />
                        </Grid>
                        <Grid
                            size={{
                                xs: 12,
                                md: 5,
                            }}
                        >
                            <EstimateSummary
                                projectType={activeType}
                                totalWeeks={totalWeeks}
                                whatsAppUrl={whatsAppUrl}
                            />
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};

export default ProjectEstimator;
