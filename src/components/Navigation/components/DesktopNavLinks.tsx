import type { FC } from "react";
import Box from "@mui/material/Box";
import { alpha, type Theme } from "@mui/material/styles";
import { NAV_LINKS, isActivePath } from "../navLinks";

type DesktopNavLinksProps = {
    currentPath?: string;
};

export const DesktopNavLinks: FC<DesktopNavLinksProps> = ({ currentPath }) => (
    <Box
        component="nav"
        aria-label="Navegación principal"
        sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1.5 }}
    >
        {NAV_LINKS.map((item) => {
            const isActive = isActivePath(item.path, currentPath);

            return (
                <Box
                    key={item.path}
                    component="a"
                    href={item.path}
                    aria-current={isActive ? "page" : undefined}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.8,
                        px: 1.8,
                        py: 0.8,
                        borderRadius: "8px",
                        color: isActive ? "primary.main" : "text.primary",
                        backgroundColor: (theme: Theme) =>
                            isActive ? alpha(theme.palette.primary.main, 0.12) : "transparent",
                        textDecoration: "none",
                        fontSize: "0.925rem",
                        fontWeight: isActive ? 700 : 500,
                        transition: "background-color 0.2s ease, color 0.2s ease",
                        "&:hover": {
                            backgroundColor: (theme: Theme) =>
                                alpha(theme.palette.text.primary, 0.06),
                            color: "primary.main",
                        },
                    }}
                >
                    <item.icon aria-hidden="true" sx={{ fontSize: "1.1rem", opacity: 0.85 }} />
                    {item.title}
                </Box>
            );
        })}
    </Box>
);
