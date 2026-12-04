import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import type { ServiceItem } from "./data";

type ServiceCardProps = {
    service: ServiceItem;
};

const subtleSurface = (theme: Theme, opacity: number) => alpha(theme.palette.text.primary, opacity);

export const ServiceCard: FC<ServiceCardProps> = ({ service }) => {
    const { icon: IconComponent, badgeColor } = service;

    return (
        <Card
            component="article"
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: "16px",
                backgroundColor: (theme: Theme) =>
                    alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.7 : 0.85),
                backdropFilter: "blur(14px)",
                transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: badgeColor,
                    boxShadow: (theme: Theme) =>
                        `0 16px 36px ${alpha("#000", theme.palette.mode === "dark" ? 0.45 : 0.08)}, 0 0 24px ${alpha(badgeColor, 0.15)}`,
                    "& .service-icon-box": {
                        transform: "scale(1.08)",
                        boxShadow: `0 6px 20px ${alpha(badgeColor, 0.25)}`,
                    },
                },
            }}
        >
            <Box
                aria-hidden="true"
                sx={{ height: "3px", width: "100%", background: `linear-gradient(90deg, ${badgeColor} 0%, transparent 100%)` }}
            />

            <CardContent sx={{ p: { xs: 3, sm: 3.5 }, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
                    <Box
                        className="service-icon-box"
                        aria-hidden="true"
                        sx={{
                            width: 50,
                            height: 50,
                            borderRadius: "12px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: alpha(badgeColor, 0.1),
                            color: badgeColor,
                            border: `1px solid ${alpha(badgeColor, 0.2)}`,
                            transition: "transform 0.3s ease, box-shadow 0.3s ease",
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
                            backgroundColor: (theme: Theme) => subtleSurface(theme, 0.05),
                            color: "text.secondary",
                            border: (theme: Theme) => `1px solid ${theme.palette.divider}`,
                        }}
                    />
                </Box>

                <Typography
                    variant="h5"
                    component="h3"
                    sx={{ fontWeight: 700, fontSize: { xs: "1.18rem", md: "1.28rem" }, lineHeight: 1.35, mb: 1.5, color: "text.primary" }}
                >
                    {service.title}
                </Typography>

                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6, mb: 3, fontSize: "0.92rem" }}>
                    {service.description}
                </Typography>

                <Box component="ul" sx={{ display: "grid", gap: 1.2, mb: 3.5, flexGrow: 1, p: 0, listStyle: "none", alignContent: "start" }}>
                    {service.highlights.map((point) => (
                        <Box component="li" key={point} sx={{ display: "flex", alignItems: "flex-start", gap: 1.2 }}>
                            <CheckCircleOutlineRoundedIcon
                                aria-hidden="true"
                                sx={{ fontSize: "1.1rem", color: badgeColor, mt: "3px", flexShrink: 0 }}
                            />
                            <Typography variant="body2" sx={{ color: "text.primary", fontSize: "0.86rem", lineHeight: 1.45 }}>
                                {point}
                            </Typography>
                        </Box>
                    ))}
                </Box>

                <Box
                    component="ul"
                    aria-label="Tecnologías"
                    sx={{
                        pt: 2.5,
                        m: 0,
                        pl: 0,
                        listStyle: "none",
                        borderTop: (theme: Theme) => `1px solid ${theme.palette.divider}`,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 0.8,
                    }}
                >
                    {service.technologies.map((tech) => (
                        <Chip
                            key={tech}
                            component="li"
                            label={tech}
                            size="small"
                            sx={{
                                fontSize: "0.7rem",
                                fontWeight: 600,
                                borderRadius: "6px",
                                backgroundColor: (theme: Theme) => subtleSurface(theme, 0.04),
                                color: "text.secondary",
                            }}
                        />
                    ))}
                </Box>
            </CardContent>
        </Card>
    );
};
