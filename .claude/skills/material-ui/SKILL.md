---
name: material-ui
description: Estándares de Material-UI (MUI v5) + Emotion para la UI del portfolio MauroDev (Astro + islas React). Usar al crear o modificar componentes, secciones, cards, modales, formularios o estilos.
---

# Material-UI (MUI) + Emotion — MauroDev

## Uso de componentes
- Usar componentes MUI para UI interactiva y layout: `Box`, `Stack`, `Grid`, `Card`, `Typography`, `Button`, `TextField`, `Dialog`, `Drawer`, `Chip`, `Alert`, `CircularProgress`.
- Importar por ruta para tree-shaking: `import Card from "@mui/material/Card";`, `import SendRoundedIcon from "@mui/icons-material/SendRounded";`.
- Preferir el equivalente MUI antes que HTML nativo cuando aporte comportamiento o accesibilidad (`Button`, `TextField`, `Dialog`). Para estructura semántica de sección usar `Box component="section"` o el `styled.ts` del módulo.
- Reutilizar componentes de `src/components/` antes de crear nuevos (ver `.claude/rules/frontend.md`).

## Tema
- Toda isla React que use MUI se envuelve en `<ThemeRegistry>` (`@components/ThemeRegistry`), que sincroniza `light/dark` con el atributo `data-theme` de `<body>`.
- Colores, tipografía y radios salen de `getMuiTheme` (`src/styles/theme.ts`). Usar `theme.palette.*` en `sx` o callbacks `(theme) => ...`; no hardcodear hex nuevos.
- Diferencias por modo: `theme.palette.mode === "dark" ? ... : ...`. Si el mismo patrón se repite en varios componentes, moverlo a `components.<MuiX>.styleOverrides` del tema.
- Tipar el callback con `Theme` de `@mui/material/styles` en lugar de `any`.

## Estilos
- `sx` para ajustes puntuales y responsive (`{ xs: ..., sm: ..., md: ... }`).
- `styled.ts` del módulo (Emotion) para estructura de secciones y estilos que crecen: `import * as S from "./styled"`.
- Si un `sx` supera ~10 propiedades o se repite, extraerlo a `styled.ts` o a un subcomponente.
- Prohibido Tailwind, Bootstrap y `styled-components`.

## Formularios
- Inputs MUI siempre envueltos en `<Controller>` de `react-hook-form` (ver skill `react-hook-form`).

## Accesibilidad
- `IconButton` siempre con `aria-label` en español.
- `Dialog` con `aria-labelledby` apuntando a su título.
- Verificar contraste en ambos modos.
