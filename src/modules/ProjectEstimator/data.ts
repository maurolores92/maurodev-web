import type { ProjectType, FeatureOption } from "./types";

export const PROJECT_TYPES: ProjectType[] = [
    {
        id: "saas",
        title: "Plataforma SaaS / App Web",
        subtitle: "Software a medida con arquitectura escalable y panel admin",
        baseWeeks: 3,
        recommendedStack: ["React", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "Docker"],
        icon: "rocket",
    },
    {
        id: "whatsapp",
        title: "WhatsApp con IA & Agente 24/7",
        subtitle: "Atención, calificación de prospectos y agendamiento inteligente",
        baseWeeks: 2,
        recommendedStack: ["WhatsApp Cloud API", "OpenAI GPT-4o", "Node.js", "n8n", "Vector DB"],
        icon: "whatsapp",
    },
    {
        id: "automation",
        title: "Automatización & Integraciones",
        subtitle: "Conexión de CRMs, ERPs, Webhooks y eliminación de tareas manuales",
        baseWeeks: 1.5,
        recommendedStack: ["n8n", "Make", "Python", "REST APIs", "PostgreSQL"],
        icon: "bolt",
    },
    {
        id: "web_seo",
        title: "Página Web & SEO de Alto Impacto",
        subtitle: "Velocidad de carga < 1s, conversión y presencia corporativa",
        baseWeeks: 1,
        recommendedStack: ["Astro", "React", "TypeScript", "Material-UI", "Core Web Vitals"],
        icon: "globe",
    },
];

export const FEATURE_OPTIONS: FeatureOption[] = [
    {
        id: "auth_rbac",
        label: "Autenticación & Roles de Usuario (RBAC)",
        description: "Control de acceso seguro para administradores, clientes y operadores.",
        addedWeeks: 0.5,
    },
    {
        id: "payments",
        label: "Pasarela de Pagos & Facturación",
        description: "Integración con Stripe, Mercado Pago o cobros recurrentes.",
        addedWeeks: 0.5,
    },
    {
        id: "crm_integration",
        label: "Integración con CRM o ERP existente",
        description: "Sincronización bidireccional automática de contactos y pedidos.",
        addedWeeks: 0.5,
    },
    {
        id: "rag_ai",
        label: "Base de Conocimiento IA (RAG)",
        description: "La IA responde leyendo manuales, catálogos y políticas internas de tu empresa.",
        addedWeeks: 0.8,
    },
    {
        id: "analytics",
        label: "Métricas en Tiempo Real & Reportes",
        description: "Panel de métricas con gráficos interactivos y exportación de datos.",
        addedWeeks: 0.5,
    },
];
