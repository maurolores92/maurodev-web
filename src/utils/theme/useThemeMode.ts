import { useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";

const THEME_ATTRIBUTE = "data-theme";
const DEFAULT_THEME: ThemeMode = "dark";

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

const readThemeMode = (): ThemeMode =>
    document.body?.getAttribute(THEME_ATTRIBUTE) === "light" ? "light" : "dark";

/** A single MutationObserver shared by every island that needs the current theme. */
const subscribe = (listener: () => void) => {
    listeners.add(listener);

    if (!observer) {
        observer = new MutationObserver(() => listeners.forEach((notify) => notify()));
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: [THEME_ATTRIBUTE],
        });
    }

    return () => {
        listeners.delete(listener);
        if (listeners.size > 0 || !observer) return;
        observer.disconnect();
        observer = null;
    };
};

/**
 * Current site theme, synced with `data-theme` on <body>.
 * Server render always returns the default theme so hydration stays consistent.
 */
export const useThemeMode = (): ThemeMode =>
    useSyncExternalStore(subscribe, readThemeMode, () => DEFAULT_THEME);
