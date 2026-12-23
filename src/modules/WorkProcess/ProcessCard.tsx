import type { FC } from "react";
import type { Theme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import type { ProcessStep } from "./types";

type ProcessCardProps = {
    step: ProcessStep;
};

export const ProcessCard: FC<ProcessCardProps> = ({ step }) => (
    <Card
        sx={{
            p: 3,
            height: "100%",
            borderRadius: 3.5,
            display: "flex",
            flexDirection: "column",
            border: (theme: Theme) =>
                theme.palette.mode === "dark" ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(0, 0, 0, 0.08)",
            backgroundColor: (theme: Theme) => (theme.palette.mode === "dark" ? "rgba(17, 24, 39, 0.75)" : "#FFFFFF"),
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
            transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
            "&:hover": {
                transform: "translateY(-4px)",
                borderColor: step.color,
                boxShadow: `0 16px 36px ${step.color}22`,
            },
        }}
    >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Box
                sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: `${step.color}20`,
                    color: step.color,
                }}
            >
                <step.icon sx={{ fontSize: 22 }} />
            </Box>
            <Typography
                variant="h4"
                component="span"
                aria-hidden="true"
                sx={{
                    fontWeight: 900,
                    color: (theme: Theme) =>
                        theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.12)",
                    letterSpacing: -1,
                }}
            >
                {step.number}
            </Typography>
        </Box>

        <Typography variant="h6" component="h3" sx={{ fontWeight: 800, fontSize: "1.05rem", mb: 1 }}>
            {step.title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.55, mb: 2.5, flex: 1 }}>
            {step.description}
        </Typography>

        <Box sx={{ pt: 2, borderTop: (theme: Theme) => `1px solid ${theme.palette.divider}` }}>
            <Stack spacing={0.8}>
                {step.deliverables.map((deliverable) => (
                    <Stack
                        key={deliverable}
                        direction="row"
                        spacing={0.8}
                        sx={{
                            alignItems: "center",
                        }}
                    >
                        <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: step.color }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: "text.primary" }}>
                            {deliverable}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Box>
    </Card>
);
