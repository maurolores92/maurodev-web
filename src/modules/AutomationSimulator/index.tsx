import { alpha, type Theme } from "@mui/material/styles";
import { useState, type FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { Reveal } from "@utils/animations/Reveal";
import { PipelineVisualizer } from "./PipelineVisualizer";
import { TerminalConsole } from "./TerminalConsole";
import { SCENARIOS } from "./data";
import { STEP_INTERVAL_MS, useSimulationRunner } from "./useSimulationRunner";

export const AutomationSimulator: FC = () => {
    const [section, setSection] = useState<HTMLElement | null>(null);
    const { scenario, scenarioIndex, activeStepIndex, visibleLogCount, isRunning, run, selectScenario } =
        useSimulationRunner(section);

    return (
        <ThemeRegistry>
            <Box
                ref={setSection}
                component="section"
                id="simulador"
                sx={{
                    py: { xs: 8, md: 12 },
                    backgroundColor: (theme: Theme) =>
                        theme.palette.mode === "dark" ? "rgba(10, 15, 29, 0.75)" : "rgba(241, 245, 249, 0.65)",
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
                    <Reveal variant="mask">
                        <Box sx={{ textAlign: "center", mb: 5 }}>
                            <Chip
                                label="Arquitectura en Acción"
                                size="small"
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "0.78rem",
                                    mb: 1.5,
                                    color: "secondary.main",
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
                                Comprueba de forma interactiva cómo orquesto APIs, agentes de IA, flujos en n8n y bases
                                de datos para responder a eventos en menos de 500ms.
                            </Typography>
                        </Box>
                    </Reveal>

                    {/* Scenario Selector & Controls */}
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.5}
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 4,
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            {SCENARIOS.map((sc, index) => (
                                <Chip
                                    key={sc.id}
                                    label={sc.title}
                                    onClick={() => selectScenario(index)}
                                    color={scenarioIndex === index ? "primary" : "default"}
                                    variant={scenarioIndex === index ? "filled" : "outlined"}
                                    sx={{ fontWeight: 600, py: 1.8 }}
                                />
                            ))}
                        </Stack>

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={run}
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
                                "&.Mui-disabled": {
                                    color: "primary.contrastText",
                                    bgcolor: (theme: Theme) => alpha(theme.palette.primary.main, 0.75),
                                },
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
                        stepIntervalMs={STEP_INTERVAL_MS}
                    />

                    <TerminalConsole logs={scenario.logs} visibleLogCount={visibleLogCount} isRunning={isRunning} />
                </Container>
            </Box>
        </ThemeRegistry>
    );
};
