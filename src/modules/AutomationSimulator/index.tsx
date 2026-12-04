import type { Theme } from "@mui/material/styles";
import { useState, useCallback, useRef, type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { PipelineVisualizer } from "./PipelineVisualizer";
import { TerminalConsole } from "./TerminalConsole";
import { SCENARIOS } from "./data";

export const AutomationSimulator: FC = () => {
    const [selectedScenarioId, setSelectedScenarioId] = useState<string>("whatsapp_lead");
    const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
    const [visibleLogCount, setVisibleLogCount] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const timerRef = useRef<any>(null);

    const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) || SCENARIOS[0];

    const runSimulation = useCallback(() => {
        if (isRunning) return;
        setIsRunning(true);
        setActiveStepIndex(0);
        setVisibleLogCount(1);

        let currentStep = 0;
        if (timerRef.current) clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            currentStep += 1;
            if (currentStep < scenario.steps.length) {
                setActiveStepIndex(currentStep);
                setVisibleLogCount((prev) => Math.min(prev + 1, scenario.logs.length));
            } else {
                if (timerRef.current) clearInterval(timerRef.current);
                setIsRunning(false);
                setActiveStepIndex(scenario.steps.length);
                setVisibleLogCount(scenario.logs.length);
            }
        }, 600);
    }, [isRunning, scenario]);

    const handleSelectScenario = (id: string) => {
        if (timerRef.current) clearInterval(timerRef.current);
        setSelectedScenarioId(id);
        setActiveStepIndex(0);
        setVisibleLogCount(0);
        setIsRunning(false);
    };

    return (
        <ThemeRegistry>
            <Box
                component="section"
                id="simulador"
                sx={{
                    py: { xs: 8, md: 12 },
                    backgroundColor: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "rgba(10, 15, 29, 0.75)"
                            : "rgba(241, 245, 249, 0.65)",
                    borderTop: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.06)"
                            : "1px solid rgba(0, 0, 0, 0.06)",
                    borderBottom: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.06)"
                            : "1px solid rgba(0, 0, 0, 0.06)",
                }}
            >
                <Container maxWidth="lg">
                    {/* Header */}
                    <Box sx={{ textAlign: "center", mb: 5 }}>
                        <Chip
                            label="Arquitectura en Acción"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                mb: 1.5,
                                color: "#3B82F6",
                                bgcolor: "rgba(59, 130, 246, 0.12)",
                                border: "1px solid rgba(59, 130, 246, 0.3)",
                            }}
                        />
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "1.9rem", sm: "2.4rem", md: "2.8rem" },
                                letterSpacing: "-0.6px",
                                mb: 1.5,
                            }}
                        >
                            Simulador Interactivo de Automatizaciones
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 680, mx: "auto", fontSize: "1.02rem" }}
                        >
                            Comprueba de forma interactiva cómo orquesto APIs, agentes de IA,
                            flujos en n8n y bases de datos para responder a eventos en menos de 500ms.
                        </Typography>
                    </Box>

                    {/* Scenario Selector & Controls */}
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.5}
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 4 }}
                    >
                        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                            {SCENARIOS.map((sc) => (
                                <Chip
                                    key={sc.id}
                                    label={sc.title}
                                    onClick={() => handleSelectScenario(sc.id)}
                                    color={selectedScenarioId === sc.id ? "primary" : "default"}
                                    variant={selectedScenarioId === sc.id ? "filled" : "outlined"}
                                    sx={{ fontWeight: 600, py: 1.8 }}
                                />
                            ))}
                        </Stack>

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={runSimulation}
                            disabled={isRunning}
                            startIcon={
                                isRunning ? (
                                    <AutorenewRoundedIcon sx={{ animation: "spin 1s linear infinite" }} />
                                ) : (
                                    <PlayArrowRoundedIcon />
                                )
                            }
                            sx={{
                                px: 3,
                                py: 1.1,
                                borderRadius: 2.5,
                                fontWeight: 700,
                                "@keyframes spin": {
                                    "0%": { transform: "rotate(0deg)" },
                                    "100%": { transform: "rotate(360deg)" },
                                },
                            }}
                        >
                            {isRunning ? "Procesando Flujo..." : scenario.triggerLabel}
                        </Button>
                    </Stack>

                    {/* Visualizer & Logs */}
                    <PipelineVisualizer
                        steps={scenario.steps}
                        activeStepIndex={activeStepIndex}
                        isRunning={isRunning}
                    />

                    <TerminalConsole
                        logs={scenario.logs}
                        visibleLogCount={visibleLogCount}
                    />
                </Container>
            </Box>
        </ThemeRegistry>
    );
};
