import type { FC } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";

type ServicesHeaderProps = {
    headingLevel: "h1" | "h2";
};

export const ServicesHeader: FC<ServicesHeaderProps> = ({ headingLevel }) => (
    <Box sx={{ textAlign: "center", mb: { xs: 6, md: 9 } }}>
        <Typography
            component="p"
            sx={{
                color: "secondary.main",
                fontWeight: 700,
                fontSize: "0.82rem",
                textTransform: "uppercase",
                letterSpacing: "1.8px",
                display: "inline-block",
                px: 1.8,
                py: 0.6,
                mb: 2,
                borderRadius: "30px",
                backgroundColor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.1),
                border: (theme: Theme) => `1px solid ${alpha(theme.palette.secondary.main, 0.22)}`,
            }}
        >
            Capacidades & Especialidades
        </Typography>

        <Typography
            id="services-title"
            component={headingLevel}
            variant="h2"
            sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.6rem", md: "3rem" },
                letterSpacing: "-0.8px",
                lineHeight: 1.2,
                mb: 2.5,
            }}
        >
            Soluciones Digitales,{" "}
            <Box
                component="span"
                sx={{
                    background: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "linear-gradient(135deg, #60A5FA 0%, #A855F7 100%)"
                            : `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                }}
            >
                IA & Automatización
            </Box>
        </Typography>

        <Typography
            variant="body1"
            sx={{
                color: "text.secondary",
                maxWidth: 740,
                mx: "auto",
                fontSize: { xs: "0.98rem", md: "1.1rem" },
                lineHeight: 1.7,
            }}
        >
            Diseño e implemento software a medida: plataformas web de alto tráfico, integraciones
            de flujos de trabajo sin fricción y asistentes de inteligencia artificial que trabajan 24/7.
        </Typography>
    </Box>
);
