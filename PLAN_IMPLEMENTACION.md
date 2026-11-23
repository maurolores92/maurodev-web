# 🚀 Plan de Modernización Visual, Arquitectura & Migración a pnpm — MauroDev

> **Roles**: Senior UX/UI Designer & Ingeniero de Sistemas  
> **Fecha**: Noviembre 2026  
> **Estado**: ✅ **Completado con Éxito (100%)**  
> **Objetivo**: Transformar el sitio web en una plataforma tecnológica profesional de alto impacto para soluciones de software, eliminando marcas de portfolio personal (fotos de perfil), migrando el gestor de paquetes a **pnpm**, saneando dependencias obsoletas, implementando un sistema de diseño moderno basado en **Material-UI (MUI)** y estructurando claramente la oferta de **Servicios (Automatizaciones, Web Apps, Páginas Web, WhatsApp IA y Soluciones con IA)** diferenciada de la **Especialización Técnica & Enfoque de Ingeniería**.

---

## 🎯 1. Pilares de la Transformación

1. **Reorientación de Marca & Separación Modular de Secciones**:
   - **Sección 1: Capacidades & Especialidades (Servicios)**:
     - *Automatizaciones & Integraciones de Sistemas* (n8n, Make, Webhooks, APIs, Python/Node.js).
     - *Aplicaciones Web Escalables & Plataformas SaaS* (React, Next.js, NestJS, Docker, PostgreSQL).
     - *Páginas Web Corporativas & eCommerce de Alta Conversión* (Astro, Next.js, Headless CMS, 100% Core Web Vitals, SEO).
     - *WhatsApp con Inteligencia Artificial & Agentes 24/7* (WhatsApp Cloud API, OpenAI, Claude, Gemini, RAG).
     - *Aplicaciones con IA & Soluciones Cognitivas* (Sistemas RAG, Embeddings, bases vectoriales, procesamiento inteligente de datos).
   - **Sección 2: Especialización Técnica & Enfoque de Ingeniería**:
     - 4 Pilares de ingeniería: *Clean Architecture & Modularidad*, *Rendimiento Extremo & Core Web Vitals*, *Seguridad Robusta & Resiliencia Cloud*, y *Testing & CI/CD*.
     - Panel interactivo de métricas de arquitectura ([ArchitecturePanel.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/About/ArchitecturePanel.tsx)).
   - **Sección 3: Ecosistema Tecnológico de Producción**:
     - Tarjetas interactivas con el stack tecnológico y experiencia comprobada ([TechEcosystem.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/About/TechEcosystem.tsx)).
2. **Sistema de Diseño Unificado con Material-UI (MUI)**:
   - Configuración de tema adaptativo (Dark / Light) con tokens de diseño alineados a `.agents/DESIGN.md`.
   - Adopción de componentes MUI (`Card`, `Drawer`, `Dialog`, `Chip`, `Button`, `TextField`, `@mui/icons-material`).
   - Navbar moderna con **Glassmorphism** (`backdrop-filter: blur(16px)`).
   - Footer estructural integrado al flujo de la página (sin `position: fixed`).
3. **Estandarización de Herramientas y Migración a `pnpm`**:
   - Reemplazo definitivo de `npm` por `pnpm`.
   - Eliminación de dependencias obsoletas (`bootstrap 4`, `admin-lte`, `jquery`, `datatables.net`, `font-awesome`, `dialogflow`, `styled-components`).
   - Reducción masiva en el tiempo de instalación y compilación.
4. **Clean Code & Arquitectura Modular**:
   - Cumplimiento de límites de líneas y separación de responsabilidades (`.agents/rules/clean-code.md` y `frontend.md`).
   - Directivas de hidratación optimizadas con `client:only="react"` para eliminar fricción de SSR/CJS con Material-UI.

---

## 📦 2. Auditoría de Dependencias & Estrategia `pnpm`

### A. Dependencias Eliminadas (Dead Weight Saneado)
| Paquete | Motivo de Eliminación |
| :--- | :--- |
| `bootstrap: ^4.6.2` | Obsoleto, no se utilizaba en el código y chocaba con el diseño actual. |
| `admin-lte: ^3.2.0` | Plantilla de dashboard innecesaria en este proyecto. |
| `jquery: ^3.7.1` y `@types/jquery` | Anti-patrón en React/Astro, bundle redundante y riesgos de seguridad. |
| `datatables.net*` (bs4, dt) | Componentes de jQuery deprecados en aplicaciones modernas. |
| `jsgrid: ^1.5.3` | Grid basado en jQuery obsoleto. |
| `font-awesome: ^4.7.0` | Redundante; se estandarizó en `@mui/icons-material`. |
| `styled-components: ^4.4.1` | Innecesario (el proyecto usa `@emotion/styled`). |
| `dialogflow: ^4.0.3` | Dependencia de backend gRPC innecesaria en cliente. |
| `yarn: ^1.22.22` | Residual. |

### B. Dependencias Principales Optimizadas
- **Core**: `astro: ^4.15.2`, `@astrojs/react`, `react: ^18.3.1`, `react-dom: ^18.3.1`
- **UI & Iconos**: `@mui/material: ^5.16.7`, `@mui/icons-material: ^5.16.7`, `@emotion/react`, `@emotion/styled`
- **Formularios & Validación**: `react-hook-form: ^7.51.3`, `zod: ^3.22.4`, `@hookform/resolvers: ^3.3.4`
- **Animaciones & Utilidades**: `gsap: ^3.12.5`, `aos: ^2.3.4`, `axios: ^1.6.8`

---

## 🗓️ 3. Fases de Implementación — Estado de Ejecución

```mermaid
flowchart TD
    F1["✅ Fase 1: Migración a pnpm & Limpieza de dependencias"] --> F2["✅ Fase 2: Base de Diseño & Tema Adaptativo MUI"]
    F2 --> F3["✅ Fase 3: Header & Navbar Glassmorphism"]
    F3 --> F4["✅ Fase 4: Sistema de Botones Reutilizables MUI"]
    F4 --> F5["✅ Fase 5: Hero Tecnológico sin Fotos"]
    F5 --> F6["✅ Fase 6: Footer Estructural & Chatbot"]
    F6 --> F7["✅ Fase 7: Servicios (Automatizaciones, Web & IA)"]
    F7 --> F8["✅ Fase 8: Especialización Técnica & Ingeniería"]
    F8 --> F9["✅ Fase 9: Proyectos & Modal Dialog MUI"]
    F9 --> F10["✅ Fase 10: Contacto, Validación & Build 100%"]
```

### Detalle de Tareas:

### ✅ Fase 1: Transición a pnpm & Saneamiento de Dependencias
- [x] Depurar `package.json` eliminando dependencias obsoletas.
- [x] Configurar `.npmrc` con `auto-install-peers=true`, `shamefully-hoist=true` y `only-built-dependencies`.
- [x] Eliminar `package-lock.json` y ejecutar `pnpm install` generando `pnpm-lock.yaml`.

### ✅ Fase 2: Arquitectura Base, Tema MUI y Saneamiento Global
- [x] Crear `src/styles/theme.ts` con tokens Dark/Light mode y componentes personalizados.
- [x] Implementar `src/components/ThemeRegistry/index.tsx` con observador reactivo de `data-theme`.
- [x] Actualizar [Layout.astro](file:///d:/MauroLP/Proyectos/maurodev/src/layouts/Layout.astro) con `min-h-screen flex flex-col` y Schema JSON-LD `@type: "ProfessionalService"`.

### ✅ Fase 3: Header & Navbar Moderno (Glassmorphism & Drawer)
- [x] Rediseñar [Header/styled.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Header/styled.ts) con fondo traslúcido y `backdrop-filter: blur(16px)`.
- [x] Implementar `@mui/icons-material` en [Navigation/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/components/Navigation/index.tsx).
- [x] Menú móvil accesible con `Drawer` de MUI y botón de acción destacado.

### ✅ Fase 4: Sistema de Botones Reutilizables (MUI Button)
- [x] Refactorizar [src/components/Button](file:///d:/MauroLP/Proyectos/maurodev/src/components/Button/index.tsx) con `@mui/material/Button`.
- [x] Variantes `contained`, `outlined` y `text` con ripple y sombras adaptativas.

### ✅ Fase 5: Hero Tecnológico (Sin fotos personales)
- [x] Retirar imagen personal y crear [CodeShowcase.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Hero/CodeShowcase.tsx) con simulación de terminal interactiva macOS y métricas de producción.
- [x] Enfoque en: *"Ingeniería de Software & Soluciones con IA & Automatización"*.

### ✅ Fase 6: Footer Estructural & Asistente Interactivo (Chatbot Opción A)
- [x] Retirar `position: fixed` en [Footer/styled.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Footer/styled.ts) y diseñar grid de 3 columnas en [Footer/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Footer/index.tsx).
- [x] Copyright actualizado a 2026.
- [x] **Chatbot Moderno (Opción A)**:
  - Eliminación de la dependencia obsoleta `react-simple-chatbot`.
  - Construcción de módulo 100% nativo con Material-UI (`@mui/material`), desacoplado en componentes de menos de 150-200 líneas:
    - [ChatTrigger.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ChatBot/ChatTrigger.tsx): Botón flotante FAB con halo pulsante "Online" y animación de levitación.
    - [ChatWindow.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ChatBot/ChatWindow.tsx): Ventana de diálogo moderna con efecto glassmorphism, avatar, badge de estado, botón de reinicio y botón de cierre.
    - [ChatMessageItem.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ChatBot/ChatMessageItem.tsx): Burbujas de mensaje formateadas con soporte de negritas, viñetas y marcas de tiempo.
    - [ChatOptions.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ChatBot/ChatOptions.tsx): Opciones táctiles interactivas con navegación a sub-ramas y enlaces directos con mensaje prellenado a WhatsApp, formulario de contacto y correo.
    - [chatbotData.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ChatBot/chatbotData.ts): Árbol de decisiones guiadas para los 5 servicios (Automatizaciones, WhatsApp IA, SaaS, Páginas Web, Soluciones IA), trayectoria de Mauro (Clean Architecture, sin intermediarios) y cotizaciones inmediatas.
  - Sincronización automática de tema (Dark/Light mode) con `ThemeRegistry`.
  - Integrado a nivel global en [Layout.astro](file:///d:/MauroLP/Proyectos/maurodev/src/layouts/Layout.astro) para disponibilidad en todas las páginas.

### ✅ Fase 7: Servicios & Capacidades Empresariales (Nueva Sección Dedicada)
- [x] Crear [src/modules/Services/data.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Services/data.ts) con los 5 servicios estratégicos:
  1. *Automatizaciones & Integraciones de Sistemas*
  2. *Aplicaciones Web Escalables & Plataformas SaaS*
  3. *Páginas Web Corporativas & eCommerce de Alta Conversión*
  4. *WhatsApp con Inteligencia Artificial & Agentes 24/7*
  5. *Aplicaciones con IA & Soluciones Cognitivas*
- [x] Crear [src/modules/Services/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Services/index.tsx) con cards Material-UI interactivas, iconos específicos, checklists y pills de tecnologías.

### ✅ Fase 8: Especialización Técnica & Enfoque de Ingeniería
- [x] Refactorizar [src/modules/About/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/About/index.tsx) enfocándolo estrictamente en estándares de ingeniería:
  - Clean Architecture & Modularidad
  - Rendimiento Extremo & Core Web Vitals
  - Seguridad Robusta & Resiliencia Cloud
  - Testing, Calidad & CI/CD
- [x] Integrar el panel interactivo de métricas de calidad [ArchitecturePanel.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/About/ArchitecturePanel.tsx).
- [x] Mantener el desglose tecnológico avanzado en [TechEcosystem.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/About/TechEcosystem.tsx).

### ✅ Fase 9: Proyectos con Cards & Dialog Accesible MUI
- [x] Modernizar tarjetas con `Card` de Material-UI y chips tecnológicos.
- [x] Reemplazar modal custom en [ImageModal/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/components/ImageModal/index.tsx) por `Dialog` de MUI accesible.

### ✅ Fase 10: Formulario de Contacto, Tipos & Compilación 100%
- [x] Formulario corporativo con `TextField`, iconos de entrada y hook modular [useContactForm.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Contact/useContactForm.ts).
- [x] Tipado estricto validado con `tsc --noEmit` (0 errores).
- [x] Diagnóstico `astro check` completado en 66 archivos con **0 errores, 0 warnings y 0 hints**.
- [x] Compilación estática de producción `pnpm run build` completada con éxito en 8.18s generando todas las páginas estáticas.
- [x] Verificación de rutas en desarrollo (`pnpm run dev`): 200 OK en todas las páginas.

### ✅ Fase 11: Transformación Integral Full Stack, Casos de Estudio & Herramientas Interactivas
- [x] **Ajuste de Identidad y Tono**: Eliminación completa de términos como "ingeniero" / "ingeniería" en todo el sitio, adoptando *"Desarrollador Full Stack & Especialista en Soluciones con IA"*.
- [x] **Simulador Visual de Automatizaciones en Vivo**: [src/modules/AutomationSimulator/](file:///d:/MauroLP/Proyectos/maurodev/src/modules/AutomationSimulator/index.tsx) con selector de escenarios interactivos (Lead WhatsApp, Sincronización CRM/ERP), diagramas con animación en tiempo real y consola de telemetría de eventos.
- [x] **Calculadora Interactiva de Alcance & Estimador de Proyectos**: [src/modules/ProjectEstimator/](file:///d:/MauroLP/Proyectos/maurodev/src/modules/ProjectEstimator/ProjectEstimator.tsx) con cálculo automático de semanas, recomendación de stack y cotización instantánea prellenada hacia WhatsApp.
- [x] **Metodología Ágil en 4 Pasos ("Cómo Trabajamos")**: [src/modules/WorkProcess/](file:///d:/MauroLP/Proyectos/maurodev/src/modules/WorkProcess/index.tsx) con entregables claros por etapa (Diagnóstico, MVP Ágil, Desarrollo & Calidad, Despliegue & Hand-off).
- [x] **Casos de Estudio con Métricas de Negocio**: Enriquecimiento de [HomepageData.ts](file:///d:/MauroLP/Proyectos/maurodev/src/modules/Projects/data/HomepageData.ts) y [ImageModal](file:///d:/MauroLP/Proyectos/maurodev/src/components/ImageModal/index.tsx) con badges de impacto comercial (+45% Leads, +80% Cotizaciones, +60% Eficiencia Operativa).
- [x] **Página Dedicada de Preguntas Frecuentes (/faq)**: [src/pages/faq.astro](file:///d:/MauroLP/Proyectos/maurodev/src/pages/faq.astro) con acordeones interactivos, buscador en tiempo real, filtros por categoría y [FAQBanner.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/modules/FAQ/FAQBanner.tsx) integrado en la Home.
- [x] Enlace a FAQ añadido al menú principal de navegación [Navigation/index.tsx](file:///d:/MauroLP/Proyectos/maurodev/src/components/Navigation/index.tsx) y al Footer.

---

## 🚀 4. Métricas de Éxito Alcanzadas
- **Enfoque Comercial y Tecnológico Claro**: Oferta clara de servicios de Automatización, Web Apps, Páginas Web y WhatsApp IA.
- **Separación de Responsabilidades UX**: Los servicios comerciales y la especialización técnica de ingeniería ahora tienen sus propios espacios bien definidos y visualmente atractivos.
- **100% Sin fotos personales**: Identidad consolidada como Software Engineering Studio.
- **Cero Errores**: TypeScript estricto, Astro check con 0 avisos y carga instantánea en dev y prod.
