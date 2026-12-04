import type { FC } from "react";
import IconButton from "@mui/material/IconButton";
import { alpha, type Theme } from "@mui/material/styles";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import { toggleTheme } from "@utils/toggleTheme";
import { useThemeMode } from "@utils/theme/useThemeMode";

export const ThemeToggleButton: FC = () => {
    const themeMode = useThemeMode();
    const isDark = themeMode === "dark";

    return (
        <IconButton
            onClick={toggleTheme}
            aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
            title={isDark ? "Modo claro" : "Modo oscuro"}
            sx={{
                color: "text.primary",
                border: (theme: Theme) => `1px solid ${alpha(theme.palette.text.primary, 0.12)}`,
                borderRadius: "10px",
                p: 0.9,
                "&:hover": {
                    backgroundColor: (theme: Theme) => alpha(theme.palette.text.primary, 0.06),
                },
            }}
        >
            {isDark ? (
                <LightModeRoundedIcon sx={{ fontSize: "1.25rem", color: "warning.light" }} />
            ) : (
                <DarkModeRoundedIcon sx={{ fontSize: "1.25rem", color: "primary.main" }} />
            )}
        </IconButton>
    );
};
