import type { FC } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import type { Scenario } from "./types";

interface TerminalConsoleProps {
    logs: Scenario["logs"];
    visibleLogCount: number;
}

export const TerminalConsole: FC<TerminalConsoleProps> = ({ logs, visibleLogCount }) => {
    const displayedLogs = logs.slice(0, visibleLogCount);

    return (
        <Box
            sx={{
                width: "100%",
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                backgroundColor: "#060A14",
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
                mt: 3,
            }}
        >
            {/* Header bar */}
            <Box
                sx={{
                    px: 2,
                    py: 1.2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
            >
                <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#EF4444" }} />
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#F59E0B" }} />
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#10B981" }} />
                    <Typography
                        variant="caption"
                        sx={{
                            fontFamily: "monospace",
                            color: "#94A3B8",
                            fontSize: "0.75rem",
                            ml: 1,
                        }}
                    >
                        pipeline-telemetry.log
                    </Typography>
                </Stack>
                <Stack direction="row" spacing={0.8} alignItems="center">
                    <TerminalRoundedIcon sx={{ fontSize: 16, color: "#60A5FA" }} />
                    <Typography variant="caption" sx={{ color: "#60A5FA", fontFamily: "monospace", fontSize: "0.72rem" }}>
                        STREAM ACTIVO
                    </Typography>
                </Stack>
            </Box>

            {/* Logs stream */}
            <Box
                sx={{
                    p: 2,
                    minHeight: 140,
                    fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
                    fontSize: "0.8rem",
                    color: "#E2E8F0",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                }}
            >
                {displayedLogs.length === 0 ? (
                    <Typography variant="caption" sx={{ color: "#64748B", fontStyle: "italic", fontFamily: "monospace" }}>
                        Haz clic en &quot;Ejecutar Simulación&quot; para iniciar la traza de eventos en vivo...
                    </Typography>
                ) : (
                    displayedLogs.map((log, index) => (
                        <Box key={index} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", flexWrap: "wrap" }}>
                            <Box component="span" sx={{ color: "#64748B" }}>
                                [{log.time}]
                            </Box>
                            <Box
                                component="span"
                                sx={{
                                    color:
                                        log.level === "success"
                                            ? "#34D399"
                                            : log.level === "warn"
                                            ? "#FBBF24"
                                            : "#60A5FA",
                                    fontWeight: 600,
                                }}
                            >
                                [{log.step}]
                            </Box>
                            <Box component="span" sx={{ color: "#F1F5F9" }}>
                                {log.message}
                            </Box>
                        </Box>
                    ))
                )}
            </Box>
        </Box>
    );
};
