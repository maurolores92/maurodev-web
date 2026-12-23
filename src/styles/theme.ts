import { createTheme } from "@mui/material/styles";

export const getMuiTheme = (mode: "light" | "dark") =>
    createTheme({
        palette: {
            mode,
            primary: {
                main: mode === "dark" ? "#5B93D6" : "#1F4E79",
                light: "#DCEEFF",
                dark: "#143350",
                contrastText: "#FFFFFF",
            },
            secondary: {
                main: mode === "dark" ? "#60A5FA" : "#1D4ED8",
                contrastText: "#FFFFFF",
            },
            background: {
                default: mode === "dark" ? "#0A0F1D" : "#F8FAFC",
                paper: mode === "dark" ? "#111827" : "#FFFFFF",
            },
            text: {
                primary: mode === "dark" ? "#F9FAFB" : "#0F172A",
                secondary: mode === "dark" ? "#94A3B8" : "#475569",
            },
            success: { main: mode === "dark" ? "#5BAE7E" : "#166534", contrastText: "#FFFFFF" },
            warning: { main: "#E8C468", light: "#FBBF24" },
            error: { main: "#D96C6C" },
            divider: mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
        },
        typography: {
            fontFamily: `'Inter Variable', 'Inter', 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
            button: {
                textTransform: "none",
                fontWeight: 600,
            },
        },
        shape: {
            borderRadius: 8,
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        fontWeight: 600,
                        textTransform: "none",
                        transition: "all 0.2s ease-in-out",
                    },
                    outlined: {
                        borderWidth: "1.5px",
                        "&:hover": {
                            borderWidth: "1.5px",
                        },
                    },
                },
                variants: [
                    {
                        props: { variant: "contained", color: "primary" },
                        style: {
                            background:
                                mode === "dark"
                                    ? "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)"
                                    : "linear-gradient(135deg, #1F4E79 0%, #0F2D4A 100%)",
                            boxShadow: "0 4px 14px rgba(31, 78, 121, 0.25)",
                            "&:hover": {
                                boxShadow: "0 6px 20px rgba(31, 78, 121, 0.4)",
                                transform: "translateY(-1px)",
                            },
                        },
                    },
                    {
                        // Dark enough for white text; the palette green is meant for text on dark backgrounds.
                        props: { variant: "contained", color: "success" },
                        style: {
                            backgroundColor: "#15803D",
                            "&:hover": { backgroundColor: "#166534" },
                        },
                    },
                ],
            },
            MuiChip: {
                variants: [
                    {
                        props: { variant: "filled", color: "primary" },
                        style: {
                            backgroundColor: mode === "dark" ? "#2563EB" : "#1F4E79",
                            "&.MuiChip-clickable:hover": { backgroundColor: mode === "dark" ? "#1D4ED8" : "#143350" },
                        },
                    },
                ],
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        borderRadius: 12,
                        border:
                            mode === "dark"
                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                : "1px solid rgba(0, 0, 0, 0.06)",
                    },
                },
            },
        },
    });
