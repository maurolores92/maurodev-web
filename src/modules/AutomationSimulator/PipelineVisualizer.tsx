import type { Theme } from "@mui/material/styles";
import type { FC } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import type { PipelineStep } from "./types";
import { PipelineConnector } from "./PipelineConnector";
import { nodePulse, type ConnectorState } from "./styled";
import { useFollowActiveStep } from "./useFollowActiveStep";

interface PipelineVisualizerProps {
    steps: PipelineStep[];
    activeStepIndex: number;
    isRunning: boolean;
    /** Time each step stays active; the data packet crosses the connector in that time. */
    stepIntervalMs: number;
}

const getConnectorState = (index: number, activeStepIndex: number, isRunning: boolean): ConnectorState => {
    if (activeStepIndex > index) return "done";
    if (isRunning && activeStepIndex === index) return "flowing";
    return "idle";
};

const getStepIcon = (icon: string) => {
    switch (icon) {
        case "whatsapp":
            return <WhatsAppIcon sx={{ fontSize: 22 }} />;
        case "ai":
            return <SmartToyRoundedIcon sx={{ fontSize: 22 }} />;
        case "webhook":
            return <HubRoundedIcon sx={{ fontSize: 22 }} />;
        case "db":
            return <StorageRoundedIcon sx={{ fontSize: 22 }} />;
        case "card":
            return <CreditCardRoundedIcon sx={{ fontSize: 22 }} />;
        case "invoice":
            return <ReceiptLongRoundedIcon sx={{ fontSize: 22 }} />;
        case "code":
            return <CodeRoundedIcon sx={{ fontSize: 22 }} />;
        default:
            return <SendRoundedIcon sx={{ fontSize: 22 }} />;
    }
};

export const PipelineVisualizer: FC<PipelineVisualizerProps> = ({
    steps,
    activeStepIndex,
    isRunning,
    stepIntervalMs,
}) => {
    const scrollBoxRef = useFollowActiveStep(activeStepIndex, isRunning);

    return (
        <Box ref={scrollBoxRef} sx={{ position: "relative", width: "100%", overflowX: "auto", pb: 2, pt: 1 }}>
            <Stack
                direction="row"
                spacing={{ xs: 1.5, md: 2 }}
                sx={{
                    alignItems: "center",
                    justifyContent: { xs: "flex-start", lg: "center" },
                    minWidth: 700,
                }}
            >
                {steps.map((step, idx) => {
                    const isCurrent = isRunning && activeStepIndex === idx;
                    const isDone = activeStepIndex > idx;

                    return (
                        <Stack
                            key={step.id}
                            direction="row"
                            spacing={{ xs: 1.5, md: 2 }}
                            sx={{
                                alignItems: "center",
                            }}
                        >
                            <Box
                                sx={{
                                    width: { xs: 125, md: 145 },
                                    p: 2,
                                    borderRadius: 3,
                                    backgroundColor: (theme: Theme) =>
                                        theme.palette.mode === "dark"
                                            ? isCurrent
                                                ? "rgba(59, 130, 246, 0.2)"
                                                : "rgba(15, 23, 42, 0.85)"
                                            : isCurrent
                                              ? "rgba(31, 78, 121, 0.12)"
                                              : "#FFFFFF",
                                    border: (theme: Theme) =>
                                        isCurrent
                                            ? `2px solid ${step.color}`
                                            : isDone
                                              ? "1px solid rgba(34, 197, 94, 0.4)"
                                              : theme.palette.mode === "dark"
                                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                                : "1px solid rgba(0, 0, 0, 0.08)",
                                    boxShadow: isCurrent
                                        ? `0 0 20px ${step.color}55`
                                        : "0 4px 12px rgba(0, 0, 0, 0.05)",
                                    transform: isCurrent ? "scale(1.04)" : "none",
                                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                                    textAlign: "center",
                                    position: "relative",
                                    "&::after": isCurrent
                                        ? {
                                              content: '""',
                                              position: "absolute",
                                              inset: -2,
                                              borderRadius: "inherit",
                                              border: `2px solid ${step.color}`,
                                              animation: `${nodePulse} 1.2s ease-out infinite`,
                                              pointerEvents: "none",
                                          }
                                        : undefined,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 44,
                                        height: 44,
                                        mx: "auto",
                                        mb: 1.2,
                                        borderRadius: "50%",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        bgcolor: `${step.color}20`,
                                        color: step.color,
                                    }}
                                >
                                    {getStepIcon(step.icon)}
                                </Box>
                                <Typography
                                    variant="caption"
                                    sx={{ fontWeight: 700, display: "block", fontSize: "0.8rem", mb: 0.3 }}
                                >
                                    {step.label}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    sx={{ color: "text.secondary", fontSize: "0.72rem", display: "block" }}
                                >
                                    {step.tech}
                                </Typography>
                            </Box>

                            {idx < steps.length - 1 && (
                                <PipelineConnector
                                    state={getConnectorState(idx, activeStepIndex, isRunning)}
                                    color={step.color}
                                    travelMs={stepIntervalMs}
                                />
                            )}
                        </Stack>
                    );
                })}
            </Stack>
        </Box>
    );
};
