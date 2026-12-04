---
name: ui-ux-designer
description: Diseño UI/UX para el sitio/portfolio MauroDev — nuevas secciones, rediseños, jerarquía visual, CTAs y conversión, responsive, modo claro/oscuro, animaciones y accesibilidad. Usar al diseñar o mejorar la experiencia visual de cualquier página o sección.
---

# UI/UX — Sitio de servicios MauroDev

El sitio es la vitrina comercial: debe transmitir **seniority técnico** y llevar al visitante a **contactar** (formulario, WhatsApp, estimador de proyectos).

## Proceso
1. **Objetivo de la sección**: qué debe entender o hacer el visitante (ej. "entender los 5 servicios y pedir cotización").
2. **Contenido primero**: definir títulos, textos y prueba social (proyectos, logos, métricas) antes del estilo. Textos en español, concretos y orientados a beneficio.
3. **Jerarquía**: un mensaje principal por sección, `h2` claro, subtítulo corto, máximo 1 CTA primario + 1 secundario.
4. **Layout**: mobile-first; grids que colapsan a 1 columna; espaciado consistente (múltiplos de 8px del tema MUI).
5. **Sistema visual**: usar tokens de `src/styles/theme.ts` y la guía de `.claude/rules/styling-design.md`. Mantener el estilo moderno/tecnológico (dark por defecto, glassmorphism sutil, gradientes en CTAs) sin sobrecargar.
6. **Motion**: `FadeIn`/GSAP para entradas suaves (≤ 0.6s), escalonadas con `delay`. Nada que retrase la lectura o el LCP; respetar `prefers-reduced-motion`.
7. **Validación**: revisar en 375px, 768px y ≥1200px, en light y dark.

## Checklist de calidad
- [ ] Propuesta de valor entendible en 5 segundos en el Hero.
- [ ] CTA visible sin scroll en mobile y repetido al final de secciones largas.
- [ ] Contraste WCAG AA en ambos modos; foco visible en todos los elementos interactivos.
- [ ] Targets táctiles ≥ 44px.
- [ ] Imágenes con `alt` descriptivo; iconos decorativos con `aria-hidden`.
- [ ] Sin layout shift al cargar fuentes, imágenes o animaciones.
- [ ] Consistencia con componentes existentes (`Button`, cards de `Services`, `Projects`).

## Entregables
Cuando se pida una propuesta de diseño: describir estructura (wireframe en texto/ASCII si ayuda), contenido, componentes MUI a usar y estados (hover, foco, carga, vacío, error). Luego implementar siguiendo las reglas de `.claude/rules/`.
