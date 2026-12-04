/**
 * CSS custom properties for the legacy Emotion styles.
 * Values (light/dark) are defined in src/styles/global.css and switch with `data-theme` on <body>.
 * For MUI components use the theme palette (src/styles/theme.ts) instead.
 */
export const Theme = {
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    tertiary: "var(--tertiary)",
    bgElement: "var(--bg-element)",
    textDefault: "var(--text-default)",
    textSecondary: "var(--text-secondary)",
} as const;
