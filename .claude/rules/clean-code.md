---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Clean Code y Modularización

## 1. Límites de tamaño de archivos

| Tipo de archivo | Límite | Acción al superarlo |
| :--- | :--- | :--- |
| Componente React (`*.tsx`) | **150 - 200 líneas** (máx. 250) | Extraer subcomponentes `.tsx` dentro del mismo módulo y la lógica a hooks `use*.ts`. |
| Página Astro (`src/pages/*.astro`) | **~50 líneas** | Solo importa `Layout` y orquesta módulos. |
| Custom hook (`use*.ts`) | **150 líneas** | Dividir por responsabilidad. |
| `styled.ts` | **~250 líneas** | Separar estilos de subcomponentes en su propio archivo. |
| Datos estáticos | — | Siempre en `data.ts` del módulo, nunca hardcodeados dentro del JSX. |

## 2. Regla del Boy Scout
Si tocás un archivo que ya supera los límites (ej. `Services/index.tsx`, `Contact/index.tsx`, `ImageModal/index.tsx`, `ProjectEstimator.tsx`):
1. No sumar más JSX ni lógica directamente en ese archivo.
2. Lo nuevo nace en un subcomponente o hook propio; el archivo principal solo orquesta.
3. Si modificás un bloque existente, extraelo al subcomponente/hook correspondiente.

## 3. Principios generales
- **Early return** en lugar de `if/else` anidados; profundidad lógica máxima 2-3 niveles.
- **DRY**: antes de crear algo, buscar en `src/components/`, `src/utils/` y `src/styles/`.
- **Funciones flecha** para componentes, hooks y helpers (`export const X: FC<Props> = () => ...`).
- **Nombres con significado**: prohibidos `utils/common.ts`, `helpers/misc.ts`. Nombrar por propósito (`formatProjectTags`, `estimateProjectCost`).
- **Sin `any`**: tipar props, datos y retornos. Si un tipo de MUI obliga a castear, aislar el cast y comentarlo.
- **Sin código muerto**: eliminar imports, variables y bloques comentados que no se usan.

## 4. Separación de responsabilidades
- Los componentes visuales **no** hacen llamadas HTTP ni manejan estado complejo: delegan en hooks `use*.ts` (ej. `Contact/useContactForm.ts`).
- Cálculos, mapeos y filtros como funciones puras sin efectos secundarios.
- Configuración externa (IDs de EmailJS, Analytics) centralizada, nunca duplicada en varios componentes.
