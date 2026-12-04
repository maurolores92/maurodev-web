---
paths:
  - "src/pages/**"
  - "src/layouts/**"
  - "src/modules/**"
  - "public/**"
  - "astro.config.mjs"
  - "sitemap.cjs"
---

# SEO y Performance

El sitio compite por visibilidad: SEO y Core Web Vitals son requisitos, no extras.

## SEO
- Cada página pasa `title` y `description` únicos a `Layout.astro`; no duplicar metas fuera del layout.
- Mantener metas Open Graph / Twitter, `lang="es"`, canonical y `robots` coherentes al tocar `Layout.astro`.
- Un solo `h1` por página y jerarquía de headings ordenada (`h2` por sección, `h3` dentro).
- Texto relevante (servicios, tecnologías, ubicación) renderizado como texto real, no dentro de imágenes o canvas.
- Al agregar o renombrar una página, revisar `sitemap.cjs` y `robots.txt`.
- Enlaces internos con `<a href>` reales (no navegación solo por `onClick`).

## Performance
- Imágenes: formatos modernos (`webp`/`avif`), dimensiones explícitas (`width`/`height`) para evitar CLS, `loading="lazy"` fuera del primer viewport y prioridad alta solo para la imagen LCP.
- Minimizar JS: no agregar dependencias pesadas sin justificar; preferir APIs nativas del navegador.
- Animaciones con `transform`/`opacity` (no animar `top`, `width`, etc.). Canvas/efectos del Hero deben pausarse fuera de pantalla y respetar `prefers-reduced-motion`.
- Fuentes: `woff2` con `font-display: swap`.
- Scripts de terceros (Analytics, EmailJS) cargados de forma diferida/async.
- La compresión la hace `vite-plugin-compression`; no duplicar en `nginx.conf` sin revisar.
