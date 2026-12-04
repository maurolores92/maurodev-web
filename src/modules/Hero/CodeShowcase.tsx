import type { Theme } from "@mui/material/styles";
import { type FC } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

export const CodeShowcase: FC = () => {
    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "600px",
                mx: "auto",
                mb: 4,
                borderRadius: "14px",
                overflow: "hidden",
                border: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "1px solid rgba(255, 255, 255, 0.12)"
                        : "1px solid rgba(0, 0, 0, 0.08)",
                background: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "rgba(13, 27, 42, 0.85)"
                        : "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                boxShadow: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "0 20px 50px rgba(0, 0, 0, 0.45), 0 0 30px rgba(79, 129, 189, 0.15)"
                        : "0 20px 40px rgba(31, 78, 121, 0.1)",
                textAlign: "left",
                transition: "all 0.3s ease",
                "&:hover": {
                    transform: "translateY(-3px)",
                },
            }}
        >
            {/* Terminal Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 2,
                    py: 1.2,
                    borderBottom: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.08)"
                            : "1px solid rgba(0, 0, 0, 0.06)",
                    background: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "rgba(10, 15, 29, 0.9)"
                            : "rgba(245, 247, 250, 0.9)",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#FF5F56" }} />
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#FFBD2E" }} />
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#27C93F" }} />
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <TerminalRoundedIcon sx={{ fontSize: "0.95rem", opacity: 0.6 }} />
                    <Typography
                        variant="caption"
                        sx={{
                            fontFamily: "monospace",
                            fontWeight: 600,
                            opacity: 0.75,
                            letterSpacing: "0.04em",
                        }}
                    >
                        solutions.architecture.ts
                    </Typography>
                </Box>
                <Chip
                    icon={<CheckCircleRoundedIcon sx={{ fontSize: "0.85rem !important" }} />}
                    label="PROD READY"
                    size="small"
                    sx={{
                        height: 20,
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        bgcolor: "rgba(91, 174, 126, 0.15)",
                        color: "#5BAE7E",
                        border: "1px solid rgba(91, 174, 126, 0.3)",
                    }}
                />
            </Box>

            {/* Code Body */}
            <Box
                sx={{
                    p: { xs: 2, sm: 2.5 },
                    fontFamily: "'Fira Code', 'JetBrains Mono', 'Consolas', monospace",
                    fontSize: { xs: "0.82rem", sm: "0.88rem" },
                    lineHeight: 1.7,
                }}
            >
                <div>
                    <span style={{ color: "#778DA9" }}>const </span>
                    <span style={{ color: "#4F81BD", fontWeight: 600 }}>softwareEngineering</span>
                    <span style={{ color: "#778DA9" }}> = &#123;</span>
                </div>
                <div style={{ paddingLeft: "1.2rem" }}>
                    <span style={{ color: "#94A3B8" }}>services: </span>
                    <span style={{ color: "#E8C468" }}>["Web Apps & SaaS", "Automatizaciones", "WhatsApp IA"]</span>
                    <span style={{ color: "#94A3B8" }}>,</span>
                </div>
                <div style={{ paddingLeft: "1.2rem" }}>
                    <span style={{ color: "#94A3B8" }}>aiIntegration: </span>
                    <span style={{ color: "#60A5FA" }}>["LLM Agents", "RAG Systems", "Cognitive Workflows"]</span>
                    <span style={{ color: "#94A3B8" }}>,</span>
                </div>
                <div style={{ paddingLeft: "1.2rem" }}>
                    <span style={{ color: "#94A3B8" }}>architecture: </span>
                    <span style={{ color: "#5BAE7E" }}>"Modular Clean Code & Scalable APIs"</span>
                    <span style={{ color: "#94A3B8" }}>,</span>
                </div>
                <div style={{ paddingLeft: "1.2rem" }}>
                    <span style={{ color: "#94A3B8" }}>performance: </span>
                    <span style={{ color: "#5BAE7E" }}>"100% Core Web Vitals & Cloud Ready"</span>
                </div>
                <div>
                    <span style={{ color: "#778DA9" }}>&#125;;</span>
                </div>
            </Box>
        </Box>
    );
};
