export const THEME_STORAGE_KEY = "theme";

/**
 * Toggle the site theme between light and dark and persist the choice.
 *
 * @example
 * <button onClick={toggleTheme}>Cambiar tema</button>
 */
export const toggleTheme = () => {
    if (typeof window === "undefined") return;

    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.setAttribute("data-theme", nextTheme);
    document.documentElement.style.colorScheme = nextTheme;

    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
};
