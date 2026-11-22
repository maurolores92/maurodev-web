import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { Button } from "@components/Button";
import { servicesData } from "./data";

export const Services: FC = () => {
    return (
        <ThemeRegistry>
            <Box
                component="section"
                id="servicios"
                sx={{
                    py: { xs: 9, md: 14 },
                    backgroundColor: "background.default",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Background decorative ambient glow */}
                <Box
                    sx={{
                        position: "absolute",
                        top: "10%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: { xs: 300, md: 700 },
                        height: { xs: 300, md: 450 },
                        background: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(10, 15, 29, 0) 70%)"
                                : "radial-gradient(circle, rgba(79, 129, 189, 0.06) 0%, rgba(248, 250, 252, 0) 70%)",
                        pointerEvents: "none",
                        zIndex: 0,
                    }}
                />

                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
                    {/* Header */}
                    <Box sx={{ textAlign: "center", mb: { xs: 6, md: 9 } }}>
                        <Typography
                            component="span"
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
                                backgroundColor: (theme: any) =>
                                    theme.palette.mode === "dark"
                                        ? "rgba(59, 130, 246, 0.12)"
                                        : "rgba(59, 130, 246, 0.08)",
                                border: (theme: any) =>
                                    theme.palette.mode === "dark"
                                        ? "1px solid rgba(59, 130, 246, 0.25)"
                                        : "1px solid rgba(59, 130, 246, 0.2)",
                            }}
                        >
                            Capacidades & Especialidades
                        </Typography>

                        <Typography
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
                                    background: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "linear-gradient(135deg, #60A5FA 0%, #A855F7 100%)"
                                            : "linear-gradient(135deg, #1F4E79 0%, #3B82F6 100%)",
                                    WebkitBackgroundClip: "text",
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
                            Diseñamos e implementamos ecosistemas de software de nivel corporativo: plataformas web de alto tráfico,
                            integraciones de flujos de trabajo sin fricción y asistentes de inteligencia artificial que trabajan 24/7.
                        </Typography>
                    </Box>

                    {/* Services Cards Grid */}
                    <Grid container spacing={3.5}>
                        {servicesData.map((service, index) => {
                            const IconComponent = service.icon;
                            const isFeatured = index >= 3; // The last 2 services (WhatsApp IA & AI Apps) take wider columns
                            return (
                                <Grid
                                    item
                                    xs={12}
                                    md={isFeatured ? 6 : 4}
                                    key={service.id}
                                    sx={{ display: "flex" }}
                                >
                                    <Card
                                        sx={{
                                            width: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            borderRadius: "16px",
                                            border: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? "1px solid rgba(255, 255, 255, 0.08)"
                                                    : "1px solid rgba(0, 0, 0, 0.07)",
                                            backgroundColor: (theme: any) =>
                                                theme.palette.mode === "dark"
                                                    ? "rgba(17, 24, 39, 0.7)"
                                                    : "rgba(255, 255, 255, 0.85)",
                                            backdropFilter: "blur(14px)",
                                            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                                            position: "relative",
                                            overflow: "hidden",
                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                borderColor: service.badgeColor,
                                                boxShadow: (theme: any) =>
                                                    theme.palette.mode === "dark"
                                                        ? `0 16px 36px rgba(0, 0, 0, 0.45), 0 0 24px ${service.badgeColor}22`
                                                        : `0 16px 36px rgba(0, 0, 0, 0.08), 0 0 24px ${service.badgeColor}33`,
                                                "& .service-icon-box": {
                                                    transform: "scale(1.08)",
                                                    boxShadow: `0 6px 20px ${service.badgeColor}40`,
                                                },
                                            },
                                        }}
                                    >
                                        {/* Subtle top indicator bar */}
                                        <Box
                                            sx={{
                                                height: "3px",
                                                width: "100%",
                                                background: `linear-gradient(90deg, ${service.badgeColor} 0%, transparent 100%)`,
                                            }}
                                        />

                                        <CardContent
                                            sx={{
                                                p: { xs: 3, sm: 3.5 },
                                                display: "flex",
                                                flexDirection: "column",
                                                flexGrow: 1,
                                            }}
                                        >
                                            {/* Header: Icon + Category tag */}
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    mb: 2.5,
                                                }}
                                            >
                                                <Box
                                                    className="service-icon-box"
                                                    sx={{
                                                        width: 50,
                                                        height: 50,
                                                        borderRadius: "12px",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        backgroundColor: `${service.badgeColor}18`,
                                                        color: service.badgeColor,
                                                        border: `1px solid ${service.badgeColor}35`,
                                                        transition: "all 0.3s ease",
                                                    }}
                                                >
                                                    <IconComponent sx={{ fontSize: "1.75rem" }} />
                                                </Box>

                                                <Chip
                                                    label={service.category}
                                                    size="small"
                                                    sx={{
                                                        fontSize: "0.72rem",
                                                        fontWeight: 700,
                                                        letterSpacing: "0.5px",
                                                        borderRadius: "6px",
                                                        backgroundColor: (theme: any) =>
                                                            theme.palette.mode === "dark"
                                                                ? "rgba(255, 255, 255, 0.05)"
                                                                : "rgba(0, 0, 0, 0.04)",
                                                        color: "text.secondary",
                                                        border: (theme: any) =>
                                                            theme.palette.mode === "dark"
                                                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                                                : "1px solid rgba(0, 0, 0, 0.06)",
                                                    }}
                                                />
                                            </Box>

                                            {/* Title & Description */}
                                            <Typography
                                                variant="h5"
                                                component="h3"
                                                sx={{
                                                    fontWeight: 700,
                                                    fontSize: { xs: "1.18rem", md: "1.28rem" },
                                                    lineHeight: 1.35,
                                                    mb: 1.5,
                                                    color: "text.primary",
                                                }}
                                            >
                                                {service.title}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: "text.secondary",
                                                    lineHeight: 1.6,
                                                    mb: 3,
                                                    fontSize: "0.92rem",
                                                }}
                                            >
                                                {service.description}
                                            </Typography>

                                            {/* Key Highlights */}
                                            <Stack spacing={1.2} sx={{ mb: 3.5, flexGrow: 1 }}>
                                                {service.highlights.map((point, pIdx) => (
                                                    <Box
                                                        key={pIdx}
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "flex-start",
                                                            gap: 1.2,
                                                        }}
                                                    >
                                                        <CheckCircleOutlineRoundedIcon
                                                            sx={{
                                                                fontSize: "1.1rem",
                                                                color: service.badgeColor,
                                                                mt: "3px",
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                color: "text.primary",
                                                                fontSize: "0.86rem",
                                                                lineHeight: 1.45,
                                                            }}
                                                        >
                                                            {point}
                                                        </Typography>
                                                    </Box>
                                                ))}
                                            </Stack>

                                            {/* Tech Stack Pills */}
                                            <Box
                                                sx={{
                                                    pt: 2.5,
                                                    borderTop: (theme: any) =>
                                                        theme.palette.mode === "dark"
                                                            ? "1px solid rgba(255, 255, 255, 0.06)"
                                                            : "1px solid rgba(0, 0, 0, 0.06)",
                                                    display: "flex",
                                                    flexWrap: "wrap",
                                                    gap: 0.8,
                                                }}
                                            >
                                                {service.technologies.map((tech) => (
                                                    <Chip
                                                        key={tech}
                                                        label={tech}
                                                        size="small"
                                                        sx={{
                                                            fontSize: "0.7rem",
                                                            fontWeight: 600,
                                                            borderRadius: "6px",
                                                            backgroundColor: (theme: any) =>
                                                                theme.palette.mode === "dark"
                                                                    ? "rgba(255, 255, 255, 0.04)"
                                                                    : "rgba(0, 0, 0, 0.03)",
                                                            color: "text.secondary",
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            );
                        })}
                    </Grid>

                    {/* Bottom CTA Banner */}
                    <Box
                        sx={{
                            mt: { xs: 8, md: 10 },
                            p: { xs: 3.5, sm: 5 },
                            borderRadius: "20px",
                            textAlign: "center",
                            position: "relative",
                            overflow: "hidden",
                            background: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "linear-gradient(135deg, rgba(31, 78, 121, 0.25) 0%, rgba(17, 24, 39, 0.85) 100%)"
                                    : "linear-gradient(135deg, rgba(220, 238, 255, 0.6) 0%, rgba(255, 255, 255, 0.95) 100%)",
                            border: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "1px solid rgba(59, 130, 246, 0.25)"
                                    : "1px solid rgba(31, 78, 121, 0.2)",
                            boxShadow: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "0 20px 40px rgba(0, 0, 0, 0.3)"
                                    : "0 20px 40px rgba(31, 78, 121, 0.08)",
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "1.45rem", sm: "1.85rem" },
                                mb: 1.5,
                            }}
                        >
                            ¿Tienes un proyecto, automatización o requerimiento de IA en mente?
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{
                                color: "text.secondary",
                                maxWidth: 620,
                                mx: "auto",
                                mb: 3.5,
                                fontSize: { xs: "0.94rem", md: "1.05rem" },
                            }}
                        >
                            Evaluamos tu flujo técnico actual sin compromiso y diseñamos la solución más escalable y costo-eficiente.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                gap: 2,
                                flexWrap: "wrap",
                            }}
                        >
                            <Button
                                link="/contact"
                                variant="contained"
                                size="large"
                                endIcon={<ArrowForwardRoundedIcon />}
                            >
                                Iniciar Consulta de Proyecto
                            </Button>
                            <Button
                                link="/projects"
                                variant="outlined"
                                size="large"
                            >
                                Ver Casos de Éxito
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};
