import { useState, useEffect, type FC } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { Button } from "@components/Button";
import { toggleTheme } from "@utils/toggleTheme";
import { ThemeRegistry } from "@components/ThemeRegistry";

const navLinks = [
    { title: "Inicio", path: "/", icon: HomeRoundedIcon },
    { title: "Soluciones & Stack", path: "/about", icon: LayersRoundedIcon },
    { title: "Proyectos", path: "/projects", icon: CodeRoundedIcon },
    { title: "FAQ", path: "/faq", icon: HelpOutlineRoundedIcon },
    { title: "Contacto", path: "/contact", icon: EmailRoundedIcon },
];

export const Navigation: FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [themeMode, setThemeMode] = useState<"light" | "dark">("dark");

    useEffect(() => {
        const currentTheme =
            (document.body.getAttribute("data-theme") as "light" | "dark") ||
            "dark";
        setThemeMode(currentTheme);

        const observer = new MutationObserver(() => {
            const updated =
                (document.body.getAttribute("data-theme") as "light" | "dark") ||
                "dark";
            setThemeMode(updated);
        });

        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ["data-theme"],
        });

        return () => observer.disconnect();
    }, []);

    const handleThemeToggle = () => {
        toggleTheme();
    };

    return (
        <ThemeRegistry>
            <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, md: 3 } }}>
                {/* Desktop Navigation Links */}
                <Box
                    component="nav"
                    sx={{
                        display: { xs: "none", md: "flex" },
                        alignItems: "center",
                        gap: 1.5,
                    }}
                >
                    {navLinks.map((item) => (
                        <Box
                            key={item.path}
                            component="a"
                            href={item.path}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.8,
                                px: 1.8,
                                py: 0.8,
                                borderRadius: "8px",
                                color: "text.primary",
                                textDecoration: "none",
                                fontSize: "0.925rem",
                                fontWeight: 500,
                                transition: "all 0.2s ease",
                                "&:hover": {
                                    backgroundColor: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "rgba(255, 255, 255, 0.08)"
                                            : "rgba(0, 0, 0, 0.04)",
                                    color: "primary.main",
                                },
                            }}
                        >
                            <item.icon sx={{ fontSize: "1.1rem", opacity: 0.85 }} />
                            {item.title}
                        </Box>
                    ))}
                </Box>

                {/* Theme Toggle Button */}
                <IconButton
                    onClick={handleThemeToggle}
                    aria-label="Toggle dark/light theme"
                    sx={{
                        color: "text.primary",
                        border: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "1px solid rgba(255, 255, 255, 0.12)"
                                : "1px solid rgba(0, 0, 0, 0.08)",
                        borderRadius: "10px",
                        p: 0.9,
                        "&:hover": {
                            backgroundColor: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "rgba(255, 255, 255, 0.08)"
                                    : "rgba(0, 0, 0, 0.05)",
                        },
                    }}
                >
                    {themeMode === "dark" ? (
                        <LightModeRoundedIcon sx={{ fontSize: "1.25rem", color: "#FBBF24" }} />
                    ) : (
                        <DarkModeRoundedIcon sx={{ fontSize: "1.25rem", color: "#1F4E79" }} />
                    )}
                </IconButton>

                {/* Desktop CTA Button */}
                <Box sx={{ display: { xs: "none", lg: "block" } }}>
                    <Button link="/contact" variant="contained" size="small">
                        Iniciar Proyecto
                    </Button>
                </Box>

                {/* Mobile Menu Toggle Button */}
                <IconButton
                    aria-label="Abrir menú de navegación"
                    onClick={() => setMobileOpen(true)}
                    sx={{
                        display: { xs: "flex", md: "none" },
                        color: "text.primary",
                        p: 0.9,
                    }}
                >
                    <MenuRoundedIcon sx={{ fontSize: "1.6rem" }} />
                </IconButton>

                {/* Mobile Drawer Navigation */}
                <Drawer
                    anchor="right"
                    open={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                    PaperProps={{
                        sx: {
                            width: "280px",
                            backgroundColor: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "rgba(10, 15, 29, 0.95)"
                                    : "rgba(255, 255, 255, 0.95)",
                            backdropFilter: "blur(20px)",
                            p: 2.5,
                            borderLeft: (theme: any) =>
                                theme.palette.mode === "dark"
                                    ? "1px solid rgba(255, 255, 255, 0.08)"
                                    : "1px solid rgba(0, 0, 0, 0.06)",
                        },
                    }}
                >
                    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
                        <IconButton
                            onClick={() => setMobileOpen(false)}
                            aria-label="Cerrar menú"
                            sx={{ color: "text.primary" }}
                        >
                            <CloseRoundedIcon />
                        </IconButton>
                    </Box>

                    <List sx={{ pt: 1 }}>
                        {navLinks.map((item) => (
                            <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                                <ListItemButton
                                    component="a"
                                    href={item.path}
                                    onClick={() => setMobileOpen(false)}
                                    sx={{
                                        borderRadius: "8px",
                                        py: 1.2,
                                        "&:hover": {
                                            backgroundColor: "primary.light",
                                            color: "primary.main",
                                        },
                                    }}
                                >
                                    <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                                        <item.icon />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={item.title}
                                        primaryTypographyProps={{
                                            fontWeight: 600,
                                            fontSize: "1rem",
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>

                    <Box sx={{ mt: "auto", pt: 3 }}>
                        <Button
                            link="/contact"
                            variant="contained"
                            fullWidth
                            onClick={() => setMobileOpen(false)}
                        >
                            Iniciar Proyecto
                        </Button>
                    </Box>
                </Drawer>
            </Box>
        </ThemeRegistry>
    );
};
