import { useState, type FC } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { Button } from "@components/Button";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { DesktopNavLinks } from "./components/DesktopNavLinks";
import { ThemeToggleButton } from "./components/ThemeToggleButton";
import { MobileNavDrawer } from "./components/MobileNavDrawer";

type NavigationProps = {
    currentPath?: string;
};

export const Navigation: FC<NavigationProps> = ({ currentPath }) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <ThemeRegistry>
            <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, md: 3 } }}>
                <DesktopNavLinks currentPath={currentPath} />

                <ThemeToggleButton />

                <Box sx={{ display: { xs: "none", lg: "block" } }}>
                    <Button link="/contact/" variant="contained" size="small">
                        Iniciar Proyecto
                    </Button>
                </Box>

                <IconButton
                    aria-label="Abrir menú de navegación"
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen(true)}
                    sx={{ display: { xs: "flex", md: "none" }, color: "text.primary", p: 0.9 }}
                >
                    <MenuRoundedIcon sx={{ fontSize: "1.6rem" }} />
                </IconButton>

                <MobileNavDrawer
                    open={mobileOpen}
                    currentPath={currentPath}
                    onClose={() => setMobileOpen(false)}
                />
            </Box>
        </ThemeRegistry>
    );
};
