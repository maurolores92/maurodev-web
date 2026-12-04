import { Fragment, useEffect, useMemo, useState, type FC, type ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { getMuiTheme } from "@styles/theme";
import { useThemeMode } from "@utils/theme/useThemeMode";

interface ThemeRegistryProps {
    children: ReactNode;
}

/**
 * DEV ONLY. In `astro dev` the server render comes out with MUI's default (light) theme, which
 * shows dark text on the dark background until the island hydrates. In development we keep the
 * server markup invisible and remount it once after hydration with the real theme.
 * Production builds render the correct theme on the server: none of this runs there.
 */
const useDevThemeRepaint = () => {
    const [isRepainted, setIsRepainted] = useState(!import.meta.env.DEV);

    useEffect(() => {
        if (import.meta.env.DEV) setIsRepainted(true);
    }, []);

    return isRepainted;
};

/**
 * Keeps a real box (no `display: contents`). Islands use `client:load` / `client:idle`
 * (never `client:visible`): an island that waits to be scrolled into view would stay hidden
 * here until it hydrates.
 */
const devHiddenStyle = { visibility: "hidden" } as const;

export const ThemeRegistry: FC<ThemeRegistryProps> = ({ children }) => {
    const mode = useThemeMode();
    const theme = useMemo(() => getMuiTheme(mode), [mode]);
    const isRepainted = useDevThemeRepaint();

    return (
        <ThemeProvider theme={theme}>
            {isRepainted ? (
                <Fragment key="client">{children}</Fragment>
            ) : (
                <div key="server" style={devHiddenStyle}>
                    {children}
                </div>
            )}
        </ThemeProvider>
    );
};
