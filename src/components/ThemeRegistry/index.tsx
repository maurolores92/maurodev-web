import { useEffect, useState, useMemo, type FC, type ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { getMuiTheme } from "@styles/theme";

interface ThemeRegistryProps {
    children: ReactNode;
}

export const ThemeRegistry: FC<ThemeRegistryProps> = ({ children }) => {
    const [mode, setMode] = useState<"light" | "dark">("dark");

    useEffect(() => {
        const initialTheme =
            (document.body.getAttribute("data-theme") as "light" | "dark") ||
            (localStorage.getItem("theme") as "light" | "dark") ||
            "dark";
        setMode(initialTheme);

        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (
                    mutation.type === "attributes" &&
                    mutation.attributeName === "data-theme"
                ) {
                    const newTheme =
                        (document.body.getAttribute("data-theme") as "light" | "dark") ||
                        "dark";
                    setMode(newTheme);
                }
            }
        });

        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ["data-theme"],
        });

        return () => observer.disconnect();
    }, []);

    const theme = useMemo(() => getMuiTheme(mode), [mode]);

    return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};
