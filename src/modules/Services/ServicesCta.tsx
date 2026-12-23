import type { FC } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Button } from "@components/Button";

export const ServicesCta: FC = () => (
    <Box
        sx={{
            mt: { xs: 8, md: 10 },
            p: { xs: 3.5, sm: 5 },
            borderRadius: "20px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            background: (theme: Theme) =>
                theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.35)} 0%, ${alpha(theme.palette.background.paper, 0.85)} 100%)`
                    : `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.6)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
            border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.22)}`,
            boxShadow: (theme: Theme) =>
                `0 20px 40px ${alpha(theme.palette.mode === "dark" ? "#000" : theme.palette.primary.main, theme.palette.mode === "dark" ? 0.3 : 0.08)}`,
        }}
    >
        <Typography component="p" variant="h4" sx={{ fontWeight: 800, fontSize: { xs: "1.45rem", sm: "1.85rem" }, mb: 1.5 }}>
            ¿Tienes un proyecto, automatización o requerimiento de IA en mente?
        </Typography>

        <Typography
            variant="body1"
            sx={{ color: "text.secondary", maxWidth: 620, mx: "auto", mb: 3.5, fontSize: { xs: "0.94rem", md: "1.05rem" } }}
        >
            Evalúo tu flujo técnico actual sin compromiso y diseño la solución más escalable y
            costo-eficiente.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
            <Button link="/contact/" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />}>
                Iniciar Consulta de Proyecto
            </Button>
            <Button link="/projects/" variant="outlined" size="large">
                Ver Casos de Éxito
            </Button>
        </Box>
    </Box>
);
