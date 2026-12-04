import type { FC } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { getWhatsAppUrl } from "@data/site";

export const FAQCta: FC = () => (
    <Box
        sx={{
            p: 4,
            borderRadius: 4,
            textAlign: "center",
            background: (theme: Theme) =>
                theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha("#1E293B", 0.7)} 0%, ${alpha("#0F172A", 0.9)} 100%)`
                    : "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)",
            border: (theme: Theme) => `1px solid ${theme.palette.divider}`,
        }}
    >
        <Typography component="p" variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            ¿Tienes una consulta específica para tu empresa?
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 500, mx: "auto", mb: 3 }}>
            Conversemos directamente. Respondo en el día para analizar la viabilidad de tu idea.
        </Typography>
        <Button
            component="a"
            href={getWhatsAppUrl("Hola Mauro! Tengo una consulta adicional sobre un proyecto.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="success"
            startIcon={<WhatsAppIcon />}
            sx={{ px: 4, py: 1.3, borderRadius: 2.5, fontWeight: 700 }}
        >
            Preguntar por WhatsApp
        </Button>
    </Box>
);
