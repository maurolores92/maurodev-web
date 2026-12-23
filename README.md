# Sitio profesional de Mauricio Lores

[![CI](https://github.com/maurolores92/maurodev-web/actions/workflows/ci.yml/badge.svg)](https://github.com/maurolores92/maurodev-web/actions/workflows/ci.yml)

Mi portfolio: proyectos, servicios y contacto.

[codewithmauricio.tech](https://codewithmauricio.tech)

![Portada del sitio en modo oscuro](docs/inicio.png)

## Tecnologías

- **Astro 7** (sitio estático) + **React 19** como islas renderizadas en el servidor
- **TypeScript** estricto
- **Material UI 9** + **Emotion**
- **GSAP** (animaciones al hacer scroll)
- **React Hook Form** + **Zod** (formulario de contacto vía EmailJS)
- **@astrojs/sitemap**, `astro:assets` (imágenes WebP responsive)
- **pnpm** como gestor de paquetes

## Características

- HTML completo generado en el build: contenido indexable y visible sin esperar al JavaScript
- Casos de estudio con página propia por proyecto (`/projects/[slug]`) y filtro por categoría
- Modo claro / oscuro persistente, sin parpadeo al cargar
- Estimador interactivo de proyectos y asistente de chat con derivación a WhatsApp
- Accesibilidad: skip link, foco visible, `aria-current`, controles operables con teclado y soporte de `prefers-reduced-motion`
- SEO técnico: canonical por página, Open Graph, JSON-LD (`Person`, `ProfessionalService`, `FAQPage`, `CreativeWork`, `BreadcrumbList`), sitemap y `robots.txt`
- Página 404 personalizada

![Listado de proyectos con filtro por categoría](docs/proyectos.png)

## Estructura

```text
src/
├── pages/        # Rutas (index, about, projects, projects/[slug], faq, contact, 404)
├── layouts/      # Layout.astro: SEO, tema, Header, Footer y ChatBot
├── data/         # site.ts (identidad, contacto, JSON-LD) y projects.ts (proyectos)
├── modules/      # Secciones de página (Hero, Services, About, Projects, Contact, FAQ...)
├── components/   # Componentes reutilizables
├── styles/       # global.css, tema MUI, colores y breakpoints
├── utils/        # FadeIn, useThemeMode, toggleTheme
└── static/       # Imágenes (WebP) y logos SVG
```

Para agregar un proyecto: suma la captura en `src/static/images/`, expórtala en `src/static/images/index.tsx` y agrega el objeto en `src/data/projects.ts`. La página del caso de estudio se genera sola.

## Instalación y uso

Necesitas Node.js 24 y pnpm.

```bash
git clone https://github.com/maurolores92/maurodev-web.git
cd maurodev-web
pnpm install
pnpm dev       # servidor de desarrollo
pnpm build     # astro check + build estático en dist/
pnpm preview   # previsualizar el build
```

El build se sirve con nginx (`nginx.conf`): archivos precomprimidos (`gzip_static`), caché inmutable para `/_astro/` y página 404.
