import type { FC } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import type { Scenario } from "./types";
import * as S from "./styled";

interface TerminalConsoleProps {
    logs: Scenario["logs"];
    visibleLogCount: number;
    isRunning: boolean;
}

const LOG_LEVEL_COLOR = { success: "#34D399", warn: "#FBBF24", info: "#60A5FA" } as const;

/** "00:00.442" → "442 ms", for the live latency readout. */
const toLatencyLabel = (time: string) => {
    const [, seconds = "0"] = time.split(":");
    return `${Math.round(Number(seconds) * 1000)} ms`;
};

export const TerminalConsole: FC<TerminalConsoleProps> = ({ logs, visibleLogCount, isRunning }) => {
    const displayedLogs = logs.slice(0, visibleLogCount);
    const lastLog = displayedLogs[displayedLogs.length - 1];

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
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        alignItems: "center",
                    }}
                >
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
                <Stack
                    direction="row"
                    spacing={0.8}
                    sx={{
                        alignItems: "center",
                    }}
                >
                    <TerminalRoundedIcon sx={{ fontSize: 16, color: "#60A5FA" }} />
                    <Typography
                        variant="caption"
                        aria-live="off"
                        sx={{
                            color: "#60A5FA",
                            fontFamily: "monospace",
                            fontSize: "0.72rem",
                            fontVariantNumeric: "tabular-nums",
                        }}
                    >
                        {lastLog ? `LATENCIA ${toLatencyLabel(lastLog.time)}` : "STREAM ACTIVO"}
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
                {displayedLogs.length === 0 && (
                    <Typography variant="caption" sx={{ color: "#94A3B8", fontFamily: "monospace" }}>
                        $ esperando evento entrante… <S.Cursor aria-hidden="true" />
                    </Typography>
                )}
                {displayedLogs.map((log, index) => (
                    <S.LogLine key={`${log.time}-${index}`}>
                        <Box component="span" sx={{ color: "#94A3B8" }}>
                            [{log.time}]
                        </Box>
                        <Box component="span" sx={{ color: LOG_LEVEL_COLOR[log.level], fontWeight: 600 }}>
                            [{log.step}]
                        </Box>
                        <Box component="span" sx={{ color: "#F1F5F9" }}>
                            {log.message}
                            {isRunning && index === displayedLogs.length - 1 && (
                                <S.Cursor aria-hidden="true" style={{ marginLeft: 6 }} />
                            )}
                        </Box>
                    </S.LogLine>
                ))}
            </Box>
        </Box>
    );
};
