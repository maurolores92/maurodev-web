import type { FC, ReactNode } from "react";
import Grid from "@mui/material/Grid";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { alpha, type Theme } from "@mui/material/styles";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { PROJECT_TYPES } from "./data";

const TYPE_ICONS: Record<string, ReactNode> = {
    whatsapp: <WhatsAppIcon sx={{ fontSize: 28, color: "#22C55E" }} />,
    bolt: <BoltRoundedIcon sx={{ fontSize: 28, color: "#F59E0B" }} />,
    globe: <LanguageRoundedIcon sx={{ fontSize: 28, color: "#06B6D4" }} />,
    rocket: <RocketLaunchRoundedIcon sx={{ fontSize: 28, color: "#3B82F6" }} />,
};

type ProjectTypeSelectorProps = {
    selectedTypeId: string;
    onSelect: (typeId: string) => void;
};

export const ProjectTypeSelector: FC<ProjectTypeSelectorProps> = ({ selectedTypeId, onSelect }) => (
    <Grid container spacing={2} sx={{ mb: 4 }} role="radiogroup" aria-labelledby="estimator-step-1">
        {PROJECT_TYPES.map((type) => {
            const isSelected = selectedTypeId === type.id;

            return (
                <Grid
                    key={type.id}
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <ButtonBase
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onSelect(type.id)}
                        focusRipple
                        sx={{
                            p: 2.5,
                            width: "100%",
                            height: "100%",
                            display: "block",
                            textAlign: "left",
                            borderRadius: 3,
                            border: (theme: Theme) =>
                                isSelected
                                    ? `2px solid ${theme.palette.secondary.main}`
                                    : `1px solid ${theme.palette.divider}`,
                            backgroundColor: (theme: Theme) =>
                                isSelected
                                    ? alpha(theme.palette.secondary.main, theme.palette.mode === "dark" ? 0.12 : 0.06)
                                    : alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.7 : 1),
                            transition: "transform 0.2s ease, border-color 0.2s ease",
                            "&:hover": { transform: "translateY(-3px)" },
                        }}
                    >
                        <Box sx={{ mb: 1.5 }} aria-hidden="true">
                            {TYPE_ICONS[type.icon] ?? TYPE_ICONS.rocket}
                        </Box>
                        <Typography
                            component="span"
                            variant="subtitle1"
                            sx={{ display: "block", fontWeight: 700, mb: 0.5, fontSize: "0.98rem" }}
                        >
                            {type.title}
                        </Typography>
                        <Typography
                            component="span"
                            variant="caption"
                            sx={{ color: "text.secondary", lineHeight: 1.4, display: "block" }}
                        >
                            {type.subtitle}
                        </Typography>
                    </ButtonBase>
                </Grid>
            );
        })}
    </Grid>
);
