# Idioma y Nomenclatura

> El usuario describe requerimientos en **español** y todo el texto visible del sitio está en **español**.
> Pero el **100% de los identificadores de código** (archivos, carpetas, componentes, hooks, funciones, variables, tipos, rutas) va en **inglés**.

## Checklist antes de crear cualquier archivo o identificador
1. ¿El nombre del archivo/carpeta está en inglés? (`ProjectEstimator.tsx`, no `CotizadorProyecto.tsx`).
2. ¿Componentes, tipos e interfaces en inglés y PascalCase? (`WorkProcess`, `ServiceCard`).
3. ¿Funciones, hooks y variables en inglés y camelCase? (`useContactForm`, `isSubmitting`, `handleSend`).
4. ¿Los textos visibles (títulos, botones, labels, mensajes de validación, alertas, metas SEO) están en español?

## Convenciones
- Carpetas de módulos/componentes: PascalCase (`src/modules/Projects/`). Archivos de estilos: `styled.ts`; datos: `data.ts`; tipos: `types.ts`.
- Rutas de páginas: inglés, kebab-case.
- Mensajes de error de `zod` y textos de UI: español.
- Comentarios de código: español o inglés, pero breves y solo cuando aportan algo no obvio.

## Regla del Boy Scout de nomenclatura
Si al trabajar en un área encontrás identificadores en español (o con casing inconsistente, ej. `components/textBox`), renombralos a inglés/PascalCase, actualizá todas las importaciones y verificá con `pnpm build`.
