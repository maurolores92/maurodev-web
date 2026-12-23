import type { ChatNode, ChatOption } from "./types";

import { getMailtoUrl, getWhatsAppUrl } from "@data/site";

export const AI_NOTICE = "Responde una IA de Google y puede equivocarse. No escribas datos personales.";

/** Shown under every answer to a typed question. */
export const buildAnswerOptions = (question: string): ChatOption[] => [
    {
        label: "Seguir por WhatsApp con Mauro",
        url: getWhatsAppUrl(`Hola Mauro! Estuve hablando con el asistente de tu web. Mi consulta: ${question}`),
        isExternal: true,
        variant: "primary",
        iconType: "whatsapp",
    },
    {
        label: "Menú principal",
        targetNodeId: "welcome",
        variant: "outlined",
        iconType: "refresh",
    },
];

export const CHAT_NODES: Record<string, ChatNode> = {
    welcome: {
        id: "welcome",
        title: "Asistente Virtual",
        badge: "MauroDev AI",
        message:
            "¡Hola! 👋 Soy el asistente interactivo de **MauroDev**.\n\nMe especializo en desarrollo de software full stack, automatización de procesos e integraciones con Inteligencia Artificial.\n\n¿En qué puedo ayudarte hoy?",
        options: [
            {
                label: "⚡ Automatizaciones de Procesos",
                targetNodeId: "automation",
                variant: "outlined",
            },
            {
                label: "💬 WhatsApp con Inteligencia Artificial",
                targetNodeId: "whatsapp_ai",
                variant: "outlined",
            },
            {
                label: "🚀 Aplicaciones Web & Plataformas SaaS",
                targetNodeId: "saas_apps",
                variant: "outlined",
            },
            {
                label: "🌐 Páginas Web Corporativas & SEO",
                targetNodeId: "web_seo",
                variant: "outlined",
            },
            {
                label: "🧠 Soluciones con IA Generativa",
                targetNodeId: "gen_ai",
                variant: "outlined",
            },
            {
                label: "👨‍💻 ¿Quién es Mauro & Filosofía?",
                targetNodeId: "about_mauro",
                variant: "outlined",
            },
            {
                label: "📅 Cotizar o Iniciar un Proyecto",
                targetNodeId: "contact_quote",
                variant: "primary",
                iconType: "whatsapp",
            },
        ],
    },

    automation: {
        id: "automation",
        title: "Automatizaciones & Integraciones",
        badge: "Eficiencia Operativa",
        message:
            "⚡ **Automatizaciones & Integraciones de Sistemas**\n\nConecto tus plataformas y elimino tareas manuales repetitivas:\n\n• Flujos de integración con **n8n, Make y scripts en Python/Node.js**.\n• Sincronización bidireccional entre CRMs, ERPs, bases de datos y pasarelas de pago.\n• Manejo robusto de **Webhooks y APIs REST** con reintentos y tolerancia a fallos.\n• Menos horas de carga manual y menos errores al pasar datos.",
        options: [
            {
                label: "📲 Hablar por WhatsApp sobre Automatizaciones",
                url: getWhatsAppUrl("Hola MauroDev! Me interesa consultar sobre automatizaciones de procesos e integración de sistemas."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "📋 Ver otros servicios",
                targetNodeId: "services_list",
                variant: "secondary",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    whatsapp_ai: {
        id: "whatsapp_ai",
        title: "WhatsApp con IA & Agentes 24/7",
        badge: "Conversational AI",
        message:
            "💬 **WhatsApp con Inteligencia Artificial**\n\nTransformo tu canal de atención y ventas en un asistente que también responde fuera de horario:\n\n• Conexión formal mediante **WhatsApp Cloud API** oficial de Meta.\n• Agentes autónomos potenciados por **GPT-4o, Claude o Gemini**.\n• Calificación automática de prospectos, respuestas precisas y agendamiento.\n• Entrenamiento con el catálogo, servicios y manuales de tu negocio.",
        options: [
            {
                label: "📲 Probar Demo / Consultar por WhatsApp",
                url: getWhatsAppUrl("Hola MauroDev! Quiero saber cómo implementar un agente de WhatsApp con IA para mi empresa."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "📋 Ver otros servicios",
                targetNodeId: "services_list",
                variant: "secondary",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    saas_apps: {
        id: "saas_apps",
        title: "Aplicaciones Web & SaaS",
        badge: "Desarrollo de Software",
        message:
            "🚀 **Aplicaciones Web & Plataformas SaaS**\n\nDesarrollo de software a medida, diseñado para escalar con tu negocio:\n\n• Arquitectura limpia (**Clean Architecture, DDD y patrones modulares**).\n• Stack moderno: **React, Next.js, NestJS, TypeScript y PostgreSQL**.\n• Paneles de control avanzados, gestión de roles (RBAC) y alta seguridad.\n• Contenedores Docker, CI/CD e infraestructura Cloud lista para producción.",
        options: [
            {
                label: "📂 Explorar Proyectos en la web",
                url: "/projects/",
                variant: "secondary",
                iconType: "web",
            },
            {
                label: "📲 Cotizar una Aplicación Web",
                url: getWhatsAppUrl("Hola MauroDev! Me gustaría cotizar el desarrollo de una aplicación web a medida."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    web_seo: {
        id: "web_seo",
        title: "Páginas Web Corporativas & SEO",
        badge: "High Performance",
        message:
            "🌐 **Páginas Web Corporativas & SEO**\n\nSitios rápidos y de diseño moderno para posicionar tu marca:\n\n• Pensados para **cargar rápido**, con mediciones en Lighthouse antes de publicar.\n• Construidas con tecnologías de vanguardia: **Astro y Next.js**.\n• Optimización SEO técnica profunda (schema.org, metadata, sitemaps).\n• Diseño responsivo de nivel corporativo adaptado a cualquier dispositivo.",
        options: [
            {
                label: "📂 Ver Proyectos Web",
                url: "/projects/",
                variant: "secondary",
                iconType: "web",
            },
            {
                label: "📲 Solicitar Presupuesto Web",
                url: getWhatsAppUrl("Hola MauroDev! Necesito una página web profesional para mi empresa."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    gen_ai: {
        id: "gen_ai",
        title: "Soluciones con IA Generativa",
        badge: "Deep AI Systems",
        message:
            "🧠 **Soluciones con IA Generativa**\n\nIntegro modelos de lenguaje de última generación en tus operaciones:\n\n• **Sistemas RAG** (Retrieval-Augmented Generation) sobre tus documentos y PDFs.\n• Búsqueda semántica sobre bases vectoriales (Pinecone, pgvector, Qdrant).\n• Automatización cognitiva para clasificación, análisis y resúmenes.\n• Definimos juntos qué datos usa la IA y quién accede a ellos.",
        options: [
            {
                label: "📲 Consultar viabilidad con Mauro",
                url: getWhatsAppUrl("Hola MauroDev! Me interesa consultar la viabilidad de una solución de IA para mi negocio."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "📋 Ver otros servicios",
                targetNodeId: "services_list",
                variant: "secondary",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    services_list: {
        id: "services_list",
        title: "Catálogo de Soluciones",
        badge: "Servicios",
        message:
            "Elige cualquiera de mis especialidades para conocer cómo puedo transformar tus operaciones:",
        options: [
            {
                label: "⚡ Automatizaciones de Procesos",
                targetNodeId: "automation",
                variant: "outlined",
            },
            {
                label: "💬 WhatsApp con IA",
                targetNodeId: "whatsapp_ai",
                variant: "outlined",
            },
            {
                label: "🚀 Aplicaciones Web & SaaS",
                targetNodeId: "saas_apps",
                variant: "outlined",
            },
            {
                label: "🌐 Páginas Web & SEO",
                targetNodeId: "web_seo",
                variant: "outlined",
            },
            {
                label: "🧠 Soluciones con IA Generativa",
                targetNodeId: "gen_ai",
                variant: "outlined",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    about_mauro: {
        id: "about_mauro",
        title: "Sobre Mauro & Trayectoria",
        badge: "Desarrollador Full Stack",
        message:
            "👨‍💻 **Sobre Mauro & Filosofía de Trabajo**\n\n• **+4 años de experiencia real** diseñando e implementando soluciones de software e infraestructura para empresas.\n• **Buenas prácticas de desarrollo**: Código testeado, arquitecturas modulares y enfoque en mantenibilidad a largo plazo.\n• **Trato directo desarrollador-cliente**: Sin intermediarios comerciales ni burocracia de agencia. Comunicación ágil, transparente y entregas continuas.",
        options: [
            {
                label: "📄 Conocer Especialización Técnica",
                url: "/about/",
                variant: "secondary",
                iconType: "web",
            },
            {
                label: "💬 Coordinar llamada con Mauro",
                url: getWhatsAppUrl("Hola Mauro! Me gustaría coordinar una charla sobre un proyecto."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },

    contact_quote: {
        id: "contact_quote",
        title: "Contacto & Cotizaciones",
        badge: "Respuesta Inmediata",
        message:
            "📅 **¿Listo para iniciar o cotizar tu proyecto?**\n\nElige el canal que te resulte más cómodo para comunicarnos. Respondo en el día:",
        options: [
            {
                label: "💬 Chatear directamente por WhatsApp",
                url: getWhatsAppUrl("Hola MauroDev! Quisiera cotizar un proyecto para mi negocio."),
                isExternal: true,
                variant: "primary",
                iconType: "whatsapp",
            },
            {
                label: "✉️ Completar formulario en la web",
                url: "/contact/",
                variant: "secondary",
                iconType: "web",
            },
            {
                label: "📧 Enviar correo electrónico",
                url: getMailtoUrl("Consulta de Proyecto - MauroDev"),
                isExternal: true,
                variant: "outlined",
                iconType: "email",
            },
            {
                label: "🔙 Menú principal",
                targetNodeId: "welcome",
                variant: "outlined",
                iconType: "refresh",
            },
        ],
    },
};
