import type { FC } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import type { ProjectType } from "./types";

type EstimateSummaryProps = {
    projectType: ProjectType;
    totalWeeks: number;
    whatsAppUrl: string;
};

export const EstimateSummary: FC<EstimateSummaryProps> = ({ projectType, totalWeeks, whatsAppUrl }) => (
    <Card
        component="aside"
        aria-label="Resumen de la estimación"
        sx={{
            p: 3.5,
            borderRadius: 3.5,
            position: { md: "sticky" },
            top: { md: 96 },
            background: (theme: Theme) =>
                theme.palette.mode === "dark"
                    ? `linear-gradient(145deg, ${alpha("#1E293B", 0.7)} 0%, ${alpha("#0F172A", 0.9)} 100%)`
                    : "linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)",
            border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.3)}`,
            boxShadow: `0 16px 36px ${alpha("#000", 0.15)}`,
        }}
    >
        <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.2 }}>
            Resumen Estimado
        </Typography>
        <Typography component="p" variant="h5" sx={{ fontWeight: 800, mt: 0.5, mb: 2 }}>
            {projectType.title}
        </Typography>

        <Stack
            direction="row"
            spacing={1.5}
            sx={{
                alignItems: "center",
                mb: 3,
            }}
        >
            <AccessTimeRoundedIcon aria-hidden="true" sx={{ color: "success.main", fontSize: 26 }} />
            <Box aria-live="polite">
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
                    Tiempo Estimado de Entrega
                </Typography>
                <Typography component="p" variant="h6" sx={{ fontWeight: 800, color: "success.main" }}>
                    ~{totalWeeks} {totalWeeks === 1 ? "Semana" : "Semanas"}
                </Typography>
            </Box>
        </Stack>

        <Typography variant="caption" sx={{ fontWeight: 700, color: "text.secondary", display: "block", mb: 1 }}>
            Stack Tecnológico Recomendado:
        </Typography>
        <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3.5, p: 0, listStyle: "none" }}>
            {projectType.recommendedStack.map((tech) => (
                <Chip
                    key={tech}
                    component="li"
                    label={tech}
                    size="small"
                    sx={{
                        fontWeight: 600,
                        fontSize: "0.74rem",
                        bgcolor: (theme: Theme) => alpha(theme.palette.text.primary, 0.07),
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
            color="success"
            fullWidth
            startIcon={<WhatsAppIcon />}
            sx={{
                py: 1.4,
                borderRadius: 2.5,
                fontWeight: 700,
                fontSize: "0.95rem",
                boxShadow: (theme: Theme) => `0 4px 16px ${alpha(theme.palette.success.main, 0.35)}`,
            }}
        >
            Cotizar Configuración por WhatsApp
        </Button>
        <Typography variant="caption" sx={{ display: "block", mt: 1.5, color: "text.secondary", textAlign: "center" }}>
            Estimación orientativa: el plazo final se confirma tras revisar los requerimientos.
        </Typography>
    </Card>
);
