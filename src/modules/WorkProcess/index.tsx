import type { Theme } from "@mui/material/styles";
import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { GRID_ITEMS, Reveal } from "@utils/animations/Reveal";
import { PROCESS_STEPS } from "./data";
import { ProcessCard } from "./ProcessCard";
import { ProcessTimeline } from "./ProcessTimeline";

export const WorkProcess: FC = () => (
    <ThemeRegistry>
        <Box
            component="section"
            id="metodologia"
            sx={{
                py: { xs: 8, md: 12 },
                backgroundColor: (theme: Theme) => (theme.palette.mode === "dark" ? "#0A0F1D" : "#F8FAFC"),
            }}
        >
            <Container maxWidth="lg">
                <Reveal variant="mask">
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Chip
                            label="Metodología Ágil"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                fontSize: "0.78rem",
                                mb: 1.5,
                                color: (theme: Theme) => (theme.palette.mode === "dark" ? "#A78BFA" : "#6D28D9"),
                                bgcolor: "rgba(139, 92, 246, 0.12)",
                                border: "1px solid rgba(139, 92, 246, 0.3)",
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
                            Cómo Trabajo: De la Idea al Despliegue
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: "text.secondary", maxWidth: 660, mx: "auto", fontSize: "1.02rem" }}
                        >
                            Proceso transparente, predecible y sin burocracia de agencias. Comunicación directa y
                            entregas continuas cada semana.
                        </Typography>
                    </Box>
                </Reveal>

                <ProcessTimeline steps={PROCESS_STEPS} />

                <Reveal variant="up" stagger={GRID_ITEMS}>
                    <Grid container spacing={3}>
                        {PROCESS_STEPS.map((step) => (
                            <Grid
                                key={step.number}
                                size={{
                                    xs: 12,
                                    sm: 6,
                                    lg: 3,
                                }}
                            >
                                <ProcessCard step={step} />
                            </Grid>
                        ))}
                    </Grid>
                </Reveal>
            </Container>
        </Box>
    </ThemeRegistry>
);

export default WorkProcess;
