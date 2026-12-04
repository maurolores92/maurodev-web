import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import type { TechItem } from "./techStack";

export const TechCard: FC<{ tech: TechItem }> = ({ tech }) => (
    <Card
        component="a"
        href={tech.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${tech.name}: ${tech.experience} de experiencia (documentación oficial, se abre en una pestaña nueva)`}
        sx={{
            display: "block",
            textDecoration: "none",
            height: "100%",
            position: "relative",
            overflow: "hidden",
            borderRadius: "14px",
            backgroundColor: (theme: Theme) =>
                theme.palette.mode === "dark" ? alpha("#FFFFFF", 0.02) : alpha("#FFFFFF", 0.8),
            backdropFilter: "blur(12px)",
            transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
            "&:hover": {
                transform: "translateY(-4px)",
                borderColor: "primary.main",
                boxShadow: (theme: Theme) =>
                    `0 12px 30px ${theme.palette.mode === "dark" ? alpha("#000", 0.4) : alpha(theme.palette.secondary.main, 0.15)}`,
                "& .tech-watermark": { opacity: 0.12, transform: "scale(1.05)" },
                "& .open-icon": { opacity: 1, transform: "translate(2px, -2px)" },
            },
        }}
    >
        <Box
            className="tech-watermark"
            aria-hidden="true"
            sx={{
                position: "absolute",
                top: 0,
                right: -10,
                fontSize: "4.5rem",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-2px",
                color: "primary.main",
                opacity: 0.05,
                pointerEvents: "none",
                userSelect: "none",
                transition: "opacity 0.25s ease, transform 0.25s ease",
            }}
        >
            {tech.watermark}
        </Box>

        <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                    label={tech.category}
                    size="small"
                    sx={{
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        borderRadius: "6px",
                        backgroundColor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.1),
                        color: "primary.main",
                    }}
                />
                <OpenInNewRoundedIcon
                    className="open-icon"
                    aria-hidden="true"
                    sx={{ fontSize: "0.95rem", color: "text.secondary", opacity: 0.4, transition: "opacity 0.2s ease, transform 0.2s ease" }}
                />
            </Box>

            <Typography component="h3" variant="h6" sx={{ fontWeight: 700, fontSize: "1.05rem", color: "text.primary", mb: 0.5 }}>
                {tech.name}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem" }}>
                Experiencia comprobada: <strong>{tech.experience}</strong>
            </Typography>
        </CardContent>
    </Card>
);
