# MauroDev — Sitio web / Portfolio profesional

Sitio de presentación de servicios de software (Automatizaciones, Web Apps, Páginas Web, WhatsApp con IA, Soluciones con IA). Dominio: https://codewithmauricio.tech. Idioma del sitio: **español**.

## Stack
- **Astro 4** (`output: 'static'`) + **React 18** como islas renderizadas en el servidor (`client:load` / `client:visible`).
- **TypeScript** estricto (`astro/tsconfigs/strict`).
- **Material-UI v5** + **Emotion** (`@emotion/styled`, `@emotion/react`).
- **GSAP** (ScrollTrigger) para animaciones. El carrusel de tecnologías (LogosSlider) es propio (`useDragMarquee`), sin librería.
- **react-hook-form + zod** (`@hookform/resolvers/zod`) para formularios; envío por **EmailJS** vía `axios`.
- Gestor de paquetes: **pnpm** (no usar npm ni yarn).

## Comandos
- `pnpm dev` — servidor de desarrollo.
- `pnpm build` — `astro check` + `astro build` (el sitemap lo genera `@astrojs/sitemap`). Es la verificación obligatoria tras cambios de código.
- `pnpm preview` — previsualizar el build.

## Estructura
```
src/
├── pages/        # Rutas: index, about, projects, projects/[slug] (casos de estudio), faq, contact, 404.
├── layouts/      # Layout.astro: SEO (canonical, OG, JSON-LD), tema, skip link, Header/Footer/ChatBot.
├── data/         # site.ts (identidad, contacto, JSON-LD) y projects.ts (proyectos tipados).
├── modules/      # Secciones de página (Hero, Services, About, Projects, Contact, FAQ, ...).
│   └── <Module>/ index.tsx · styled.ts · data.ts · types.ts · use<Algo>.ts · subcomponentes .tsx
├── components/   # Reutilizables: Button, Container, Logo, Navigation, ThemeRegistry.
├── styles/       # global.css, theme.ts (tema MUI), colors, mediaQuery.
├── utils/        # animations/FadeIn, theme/useThemeMode, toggleTheme.
└── static/       # images (WebP) e icons (logos SVG por tecnología).
```

## Decisiones clave
- Dominio canónico: `https://codewithmauricio.tech` (sin `www`). Lo usa `astro.config.mjs` (`site`) para canonical, OG y sitemap.
- Las islas React se renderizan en el servidor (no `client:only`) para que el HTML tenga contenido. Ver `.claude/rules/frontend.md`.
- Voz del sitio: **primera persona del singular** ("desarrollo", "te respondo"), tratamiento de "tú". El sitio presenta a un desarrollador, no a una agencia.
- Imágenes de proyectos en WebP (máx. 1600px de ancho); las miniaturas responsive se generan en el build con `astro:assets`.

## Alias de importación
`@components/*`, `@modules/*`, `@styles/*`, `@layouts/*`, `@pages/*`, `@static/*`, `@utils/*`, `@data/*`. Usarlos siempre en lugar de rutas relativas largas.
- Están definidos en `tsconfig.json` (tipos) **y** en `astro.config.mjs` → `vite.resolve.alias` (resolución en dev y build). Si agregás uno, agregalo en ambos lugares.
- `astro.config.mjs` también redirige `@mui/system`, `@mui/utils` y `@mui/icons-material` a sus builds ESM (`/esm`). Sin eso, el render en servidor falla en `pnpm dev` con `require is not defined`. No quitarlo.

## Reglas y skills
- Reglas del proyecto: `.claude/rules/` (clean code, frontend Astro/React, idioma, estilos/diseño, SEO/performance).
- Skills: `material-ui`, `react-hook-form`, `frontend-clean-code-refactor`, `ui-ux-designer`, `modern-web-guidance`.
- No ejecutar `git commit` / `git push` salvo pedido explícito.
