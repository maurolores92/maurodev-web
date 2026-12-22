---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Frontend: Astro + islas React

## 1. Páginas y layout
- `src/pages/*.astro` solo: importa `Layout`, pasa `title` y `description` (SEO) y renderiza módulos dentro de `<main class="page-content">`.
- Cada página nueva debe tener `title` y `description` únicos y relevantes.
- Rutas en **inglés** y kebab-case (`/projects`, `/contact`, `/case-studies`).
- No poner lógica ni markup extenso en las páginas: va a `src/modules/`.

## 2. Islas React (renderizadas en el servidor)
- Las islas se renderizan a HTML en el build (SEO, LCP) y luego hidratan: `client:load` para lo visible al cargar (Header, Hero, contenido principal de páginas internas) y `client:idle` para las demás secciones. **No usar `client:visible`**: con el repintado de tema en dev (ThemeRegistry) una isla que espera al scroll queda oculta.
- **No usar `client:only`** salvo para UI que no aporta contenido (hoy solo el ChatBot): deja el HTML vacío.
- MUI está en `vite.ssr.noExternal` (astro.config.mjs) para que el render en servidor funcione.
- El render inicial debe ser idéntico en servidor y cliente: nada de `window`, `document`, `localStorage`, `Date.now()` o `Math.random()` durante el render; solo en `useEffect` o handlers. El tema se lee con `useThemeMode` (devuelve `dark` en el servidor).
- Si un bloque es puramente estático, preferir un componente `.astro` (sin JS), como `src/pages/projects/[slug].astro` y `404.astro`.
- Las secciones que se usan como contenido principal de una página aceptan `headingLevel="h1"` (Services, Projects, Contact) para que cada página tenga un único `<h1>`.

## 3. Estructura de un módulo (`src/modules/<Module>/`)
```
index.tsx        # Orquestador de la sección (export const <Module>)
styled.ts        # Estilos Emotion (import * as S from "./styled")
data.ts          # Contenido estático (textos, listas, cards)
types.ts         # Tipos del módulo
use<Feature>.ts  # Lógica / estado / llamadas externas
<SubPart>.tsx    # Subcomponentes de la sección
```
- Si el módulo exporta varias piezas, usar `index.ts` como barrel.

## 4. Reutilización de componentes
Antes de crear UI nueva, revisar `src/components/` y extender por props si hace falta:

| Componente | Ruta | Uso |
| :--- | :--- | :--- |
| `Button` | `@components/Button` | Botón/enlace MUI con estilo de marca (`link` lo convierte en `<a>`). |
| `Container` | `@components/Container` | Contenedor de ancho máximo de sección. |
| `Logo` | `@components/Logo` | Logo de marca (enlace a `/`). |
| `Navigation` | `@components/Navigation` | Navegación desktop, drawer mobile y botón de tema. Recibe `currentPath` para `aria-current`. `NAV_LINKS` vive en `navLinks.ts`. |
| `ThemeRegistry` | `@components/ThemeRegistry` | Provider del tema MUI sincronizado con `data-theme`. Envolver cada isla que use MUI. |
| `FadeIn` | `@utils/animations/FadeIn` | Revelado al hacer scroll (GSAP). Renderiza visible; solo anima lo que está fuera de pantalla y respeta `prefers-reduced-motion`. |
| `Reveal` | `@utils/animations/Reveal` | Revelado al scroll con variantes (`up`, `mask`, `scale`, `blur`) y `stagger` opcional (`GRID_ITEMS`, `DIRECT_CHILDREN`). Mismas garantías que `FadeIn`. |
| `CountUp` | `@utils/animations/CountUp` | Cuenta desde 0 el número inicial de un texto ("+40% conversiones") al entrar en pantalla. |
| `ScrambleText` | `@utils/animations/ScrambleText` | Efecto "decodificar" tipo terminal (usado en el título del Hero). El heading padre lleva el texto completo en `aria-label`. |
| `useThemeMode` | `@utils/theme/useThemeMode` | Hook con el tema actual (`light`/`dark`). Un único observer compartido. |
| `Image` | `@static/images` | `<img>` con `loading="lazy"` y `decoding="async"` por defecto. |

## 4.b Datos compartidos (`src/data/`)
- `site.ts`: identidad, contacto, redes, EmailJS, `getWhatsAppUrl`, `getMailtoUrl` y JSON-LD global. **Nunca** hardcodear email, teléfono, WhatsApp o URLs de redes en componentes.
- `projects.ts`: proyectos tipados (slug, categoría, stack, logros, resultados). Cada proyecto genera `/projects/[slug]`. Para agregar un proyecto: sumar la imagen en `src/static/images/`, exportarla y agregar el objeto a `PROJECTS`.

Si creás un componente reutilizable nuevo, agregalo a esta tabla.

## 5. UX y calidad
- **Mobile-first** y responsive en todos los breakpoints (`MediaQuery` de `@styles/mediaQuery` o breakpoints de MUI en `sx`).
- Feedback visual en acciones: estados de carga, éxito y error (ej. envío del formulario de contacto).
- Accesibilidad: HTML semántico (`section`, `header`, `nav`, `main`, `footer`), un solo `h1` por página, `alt` en imágenes, foco visible, `aria-label` en botones de solo ícono.
- Animaciones (GSAP/AOS) deben respetar `prefers-reduced-motion` y no bloquear el contenido si el JS falla.
- Verificar siempre con `pnpm build` (incluye `astro check`) al terminar.
