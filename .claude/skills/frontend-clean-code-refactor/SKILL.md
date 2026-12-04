---
name: frontend-clean-code-refactor
description: Auditoría y refactorización modular y segura de módulos/componentes del portfolio MauroDev (Astro + React + MUI). Extrae subcomponentes y custom hooks (150-200 líneas), mueve contenido a data.ts, limpia código muerto y renombra a inglés, con 100% de equivalencia funcional y visual.
---

# Refactorización Clean Code (MauroDev)

Objetivo: **100% de equivalencia funcional y visual**, código limpio y modular, sin romper rutas, SEO ni estilos.

## Directivas
1. **Alcance quirúrgico**: un módulo o componente a la vez (ej. `src/modules/Services/`). Diffs chicos y revisables.
2. **Límites**: óptimo 150-200 líneas por componente, máximo 250. Candidatos actuales: `Services/index.tsx`, `ImageModal/index.tsx`, `Contact/index.tsx`, `Hero/CanvasBackground.tsx`, `ProjectEstimator.tsx`.
3. **Sin git**: no hacer commit ni push salvo pedido explícito.

## No alterar
- Rutas en `src/pages/` y las props `title`/`description` que reciben de `Layout.astro`.
- Metas SEO, Analytics, `sitemap.cjs`.
- Directivas de hidratación (`client:only="react"`).
- Nombres de campos de formularios y `template_params` de EmailJS.
- Claves de `localStorage` (`theme`) y el atributo `data-theme`.
- Textos visibles (español), `id`/anclas usadas por la navegación (`#contact`, etc.) y el resultado visual en light/dark y en mobile.

## Flujo
1. **Análisis**: leer el archivo objetivo, mapear props, estado, efectos, datos estáticos y bloques del JSX.
2. **Datos**: mover arrays/objetos de contenido a `data.ts` y sus tipos a `types.ts`.
3. **Lógica a hooks**: `useState`/`useEffect`/GSAP/llamadas externas → `use<Feature>.ts` en el mismo módulo. Mantener la misma forma de retorno.
4. **Subcomponentes**: dividir el JSX en piezas de responsabilidad única (`ServiceCard.tsx`, `ServicesHeader.tsx`) dentro del módulo; si es reutilizable entre módulos → `src/components/<Name>/index.tsx` + `styled.ts`, y agregarlo a la tabla de `.claude/rules/frontend.md`.
5. **Estilos**: `sx` largos o repetidos → `styled.ts` o al tema; reemplazar hex sueltos por tokens del tema.
6. **Nomenclatura**: archivos/componentes en inglés PascalCase, hooks y handlers en inglés camelCase.
7. **Limpieza**: imports y variables sin uso, código comentado, `any` evitables (`Alert as any`, `theme: any` → `Theme`).
8. **Verificación**: `pnpm build` sin errores (incluye `astro check`). Si es posible, revisar visualmente con `pnpm dev`.

## Entrega
Resumen con: archivos creados/extraídos, reducción de líneas, confirmación de `pnpm build` y cualquier riesgo visual a revisar manualmente.
