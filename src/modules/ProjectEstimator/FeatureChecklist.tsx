import type { FC } from "react";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import { FEATURE_OPTIONS } from "./data";

type FeatureChecklistProps = {
    selectedFeatureIds: string[];
    onToggle: (featureId: string) => void;
};

export const FeatureChecklist: FC<FeatureChecklistProps> = ({ selectedFeatureIds, onToggle }) => (
    <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, display: "grid", gap: 1.5 }}>
        <Typography component="legend" variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: "text.primary" }}>
            Paso 2: Módulos & requerimientos específicos
        </Typography>

        {FEATURE_OPTIONS.map((feature) => {
            const isChecked = selectedFeatureIds.includes(feature.id);
            const descriptionId = `feature-${feature.id}-description`;

            return (
                <Box
                    component="label"
                    key={feature.id}
                    sx={{
                        p: 1.8,
                        borderRadius: 2.5,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        border: (theme: Theme) =>
                            `1px solid ${isChecked ? theme.palette.secondary.main : theme.palette.divider}`,
                        backgroundColor: (theme: Theme) =>
                            isChecked
                                ? alpha(theme.palette.secondary.main, theme.palette.mode === "dark" ? 0.08 : 0.04)
                                : alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.4 : 1),
                        transition: "border-color 0.15s ease, background-color 0.15s ease",
                        "&:focus-within": { outline: "2px solid", outlineColor: "secondary.main", outlineOffset: 2 },
                    }}
                >
                    <Checkbox
                        checked={isChecked}
                        onChange={() => onToggle(feature.id)}
                        color="primary"
                        sx={{ p: 0, mt: 0.2 }}
                        slotProps={{
                            input: { "aria-describedby": descriptionId },
                        }}
                    />
                    <Box sx={{ flex: 1 }}>
                        <Typography
                            component="span"
                            variant="body2"
                            sx={{ display: "block", fontWeight: 600, color: "text.primary" }}
                        >
                            {feature.label}
                        </Typography>
                        <Typography
                            id={descriptionId}
                            component="span"
                            variant="caption"
                            sx={{ color: "text.secondary", display: "block", mt: 0.3 }}
                        >
                            {feature.description}
                        </Typography>
                    </Box>
                </Box>
            );
        })}
    </Box>
);
