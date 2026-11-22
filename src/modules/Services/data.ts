import HubRoundedIcon from "@mui/icons-material/HubRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import type { ElementType } from "react";

export interface ServiceItem {
    id: string;
    title: string;
    category: string;
    description: string;
    icon: ElementType;
    badgeColor: string;
    highlights: string[];
    technologies: string[];
}

export const servicesData: ServiceItem[] = [
    {
        id: "automations",
        title: "Automatizaciones & Integraciones de Sistemas",
        category: "WORKFLOWS & APIS",
        description:
            "Conectamos tus herramientas y plataformas para erradicar tareas repetitivas, sincronizar datos en tiempo real y reducir costos operativos.",
        icon: HubRoundedIcon,
        badgeColor: "#60A5FA",
        highlights: [
            "Flujos autónomos con n8n, Make y scripts en Node.js/Python",
            "Integración de CRMs, ERPs (Tango, Salesforce) y Pasarelas de Pago",
            "Webhooks personalizados y arquitecturas reactivas orientadas a eventos",
            "Sincronización desatendida y migración segura de bases de datos",
        ],
        technologies: ["n8n", "Make", "Webhooks", "REST APIs", "Python", "Node.js"],
    },
    {
        id: "web-apps",
        title: "Aplicaciones Web Escalables & Plataformas SaaS",
        category: "FULL STACK & SAAS",
        description:
            "Desarrollo de software a medida con arquitecturas limpias, alta concurrencia y experiencias fluidas preparadas para crecer con tu negocio.",
        icon: LayersRoundedIcon,
        badgeColor: "#3B82F6",
        highlights: [
            "Arquitecturas desacopladas con React, Next.js y NestJS",
            "Paneles de administración interactivos (Dashboards) con RBAC",
            "Bases de datos optimizadas con PostgreSQL, MySQL y Prisma/TypeORM",
            "Contenedores Docker, APIs GraphQL/REST y despliegue continuo",
        ],
        technologies: ["React", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "Docker"],
    },
    {
        id: "corporate-web",
        title: "Páginas Web Corporativas & eCommerce de Alta Conversión",
        category: "WEB & PERFORMANCE",
        description:
            "Sitios web institucionales y tiendas online ultrarrápidas, diseñadas estratégicamente para captar leads y maximizar ventas.",
        icon: LanguageRoundedIcon,
        badgeColor: "#38BDF8",
        highlights: [
            "Carga ultrarrápida (< 1s) con 100% de puntuación en Core Web Vitals",
            "Desarrollo con Astro, Next.js, Headless CMS y WordPress/WooCommerce",
            "SEO técnico avanzado on-page para posicionamiento orgánico en Google",
            "Diseño responsivo centrado en conversión y accesibilidad (WCAG)",
        ],
        technologies: ["Astro", "Next.js", "WordPress", "WooCommerce", "SEO", "UI/UX"],
    },
    {
        id: "whatsapp-ai",
        title: "WhatsApp con Inteligencia Artificial & Agentes 24/7",
        category: "CONVERSATIONAL AI",
        description:
            "Convierte tu canal de WhatsApp en un centro automatizado de captación y atención que responde al instante y califica prospectos sin descanso.",
        icon: WhatsAppIcon,
        badgeColor: "#22C55E",
        highlights: [
            "Integración oficial con la API Cloud de WhatsApp Business",
            "Modelos LLM (OpenAI / Claude / Gemini) con contexto de tu catálogo",
            "Calificación y captura automática de leads hacia tu CRM",
            "Agendamiento automático de citas y seguimiento personalizado 24/7",
        ],
        technologies: ["WhatsApp Cloud API", "OpenAI", "Claude", "Gemini", "CRM Sync"],
    },
    {
        id: "ai-integrations",
        title: "Aplicaciones con IA & Soluciones Cognitivas",
        category: "AI ENGINEERING",
        description:
            "Integramos inteligencia artificial generativa y cognitiva en el core de tu negocio para multiplicar la productividad de tu equipo.",
        icon: AutoAwesomeRoundedIcon,
        badgeColor: "#A855F7",
        highlights: [
            "Sistemas RAG (Retrieval-Augmented Generation) para consulta de documentos",
            "Extracción y análisis inteligente de datos no estructurados y facturas",
            "Asistentes virtuales internos personalizados para operaciones y soporte",
            "Búsqueda semántica y bases de datos vectoriales (Pinecone / PgVector)",
        ],
        technologies: ["RAG", "Embeddings", "LangChain", "Vector DB", "LLM APIs"],
    },
];
