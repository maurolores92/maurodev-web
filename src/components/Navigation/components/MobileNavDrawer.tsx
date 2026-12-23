import type { FC } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import { alpha, type Theme } from "@mui/material/styles";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Button } from "@components/Button";
import { NAV_LINKS, isActivePath } from "../navLinks";

type MobileNavDrawerProps = {
    open: boolean;
    currentPath?: string;
    onClose: () => void;
};

export const MobileNavDrawer: FC<MobileNavDrawerProps> = ({ open, currentPath, onClose }) => (
    <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        slotProps={{
            paper: {
                sx: {
                    width: "280px",
                    backgroundColor: (theme: Theme) => alpha(theme.palette.background.default, 0.95),
                    backdropFilter: "blur(20px)",
                    p: 2.5,
                    borderLeft: (theme: Theme) => `1px solid ${theme.palette.divider}`,
                },
            },
        }}
    >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <IconButton onClick={onClose} aria-label="Cerrar menú" sx={{ color: "text.primary" }}>
                <CloseRoundedIcon />
            </IconButton>
        </Box>

        <Box component="nav" aria-label="Navegación móvil">
            <List sx={{ pt: 1 }}>
                {NAV_LINKS.map((item) => {
                    const isActive = isActivePath(item.path, currentPath);

                    return (
                        <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton
                                component="a"
                                href={item.path}
                                aria-current={isActive ? "page" : undefined}
                                selected={isActive}
                                onClick={onClose}
                                sx={{
                                    borderRadius: "8px",
                                    py: 1.2,
                                    "&:hover, &.Mui-selected": {
                                        backgroundColor: (theme: Theme) => alpha(theme.palette.primary.main, 0.12),
                                        color: "primary.main",
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                                    <item.icon aria-hidden="true" />
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.title}
                                    slotProps={{
                                        primary: { sx: { fontWeight: 600, fontSize: "1rem" } },
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Box>

        <Box sx={{ mt: "auto", pt: 3 }}>
            <Button link="/contact/" variant="contained" fullWidth onClick={onClose}>
                Iniciar Proyecto
            </Button>
        </Box>
    </Drawer>
);
