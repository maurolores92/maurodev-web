---
paths:
  - "src/**/*.{ts,tsx,astro}"
  - "public/css/**"
---

# Estilos y Sistema de Diseño

## 1. Fuentes de verdad
- **Tema MUI**: `src/styles/theme.ts` (`getMuiTheme(mode)`) — paleta (incluye `success`, `warning`, `error`), tipografía, radios y overrides.
- **CSS global estático**: `src/styles/global.css` — variables por tema (`--primary`, `--text-default`, `--surface`, `--border`, `--accent`, `--text-muted`, ...), reset, foco visible, `.skip-link`, `.visually-hidden` y `prefers-reduced-motion`. Se carga sin JS desde `Layout.astro`.
- **Variables para Emotion**: `src/styles/colors` (`Theme.textDefault` → `var(--text-default)`, etc.).
- **Breakpoints**: `src/styles/mediaQuery` (`MediaQuery.min("md")`, `MediaQuery.max("lg")`).
- No hardcodear colores nuevos: usar `theme.palette.*` con `alpha()` en `sx`, o las variables CSS en Emotion y `.astro`. Si falta un token, agregarlo al tema y a `global.css` en lugar de repetir hex en componentes.
- Callbacks de `sx`: tipar con `Theme` de `@mui/material/styles`, nunca `any`.

## 2. Paleta principal (theme.ts)
| Token | Light | Dark |
| :--- | :--- | :--- |
| `primary.main` | `#1F4E79` | `#4F81BD` |
| `secondary.main` | `#3B82F6` | `#60A5FA` |
| `background.default` | `#F8FAFC` | `#0A0F1D` |
| `background.paper` | `#FFFFFF` | `#111827` |
| `text.primary` | `#0F172A` | `#F9FAFB` |
| `text.secondary` | `#475569` | `#94A3B8` |

- Tipografía: `Inter Variable` (self-hosted vía `@fontsource-variable/inter`), fallback system fonts. Botones sin `text-transform`, peso 600.
- Radio base: 8px (cards destacadas hasta 16px).
- Estilo visual: moderno/tecnológico, glassmorphism sutil (`backdrop-filter: blur(...)`) en navbar y cards, gradientes en CTAs primarios.

## 3. Modo claro / oscuro
- El tema se controla con el atributo `data-theme` en `<body>` (`@utils/toggleTheme`) y se persiste en `localStorage("theme")`. Default: `dark`. Un script inline al inicio de `<body>` lo aplica antes del primer pintado.
- Toda isla React con MUI debe envolverse en `<ThemeRegistry>`; para leer el tema en otros componentes usar `useThemeMode()`.
- Todo componente nuevo debe verse bien en **ambos** modos; verificar contraste (WCAG AA mínimo).

## 4. Cómo estilar
- **Componentes MUI** (`Card`, `Button`, `TextField`, `Dialog`, `Drawer`, `Chip`, `Typography`, `Box`, `Stack`, `Grid`) para UI interactiva y layout. Importar por ruta (`import Box from "@mui/material/Box"`) para mejor tree-shaking.
- **Emotion `styled.ts`** del módulo para estructura de secciones y estilos reutilizados dentro del módulo (`import * as S from "./styled"`).
- **`sx`** solo para ajustes puntuales; si un `sx` supera ~10 propiedades o se repite, moverlo a `styled.ts` o al tema.
- No usar Tailwind, Bootstrap ni `styled-components` (fueron removidos del proyecto).
- Iconos: `@mui/icons-material` o `@iconify/react`; no agregar otras librerías de iconos.
