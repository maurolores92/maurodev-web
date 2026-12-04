export type FAQCategory = "general" | "development" | "ai" | "pricing";

export interface FAQItem {
    id: string;
    question: string;
    answer: string;
    category: FAQCategory;
}

export const FAQ_DATA: FAQItem[] = [
    {
        id: "faq-1",
        category: "general",
        question: "¿El código y la infraestructura desarrollada son 100% de mi propiedad?",
        answer:
            "Absolutamente sí. Todo el código fuente desarrollado, repositorios de GitHub, cuentas en servicios en la nube (AWS, Vercel, Supabase, Cloudflare) y credenciales quedan a tu nombre y bajo tu total control. No utilizo plataformas propietarias cautivas.",
    },
    {
        id: "faq-2",
        category: "development",
        question: "¿Qué pasa si ya tengo un sistema existente o un ERP funcionando?",
        answer:
            "Mis soluciones se integran de forma no invasiva. Diseño adaptadores y pipelines de integración vía Webhooks, APIs REST o bases de datos para sincronizar información con tus plataformas actuales sin interrumpir tus operaciones diarias.",
    },
    {
        id: "faq-3",
        category: "general",
        question: "¿Por qué trabajar con un desarrollador full stack directo en lugar de una agencia?",
        answer:
            "Eliminas intermediarios comerciales y burocracia. Hablas directamente con quien diseña y programa la solución. Esto se traduce en presupuestos más eficientes, entregas mucho más rápidas y una comprensión técnica real de tus necesidades sin pérdida de información.",
    },
    {
        id: "faq-4",
        category: "ai",
        question: "¿Qué tan seguros y privados están mis datos empresariales al usar IA?",
        answer:
            "Cumplo con estrictas políticas de confidencialidad. Los modelos de IA que integro (OpenAI, Claude, Gemini) se configuran mediante APIs empresariales donde tus datos nunca se utilizan para reentrenar modelos públicos. Toda la información sensible puede anonimizarse o resguardarse en bases de datos vectoriales privadas.",
    },
    {
        id: "faq-5",
        category: "development",
        question: "¿Cuáles son los tiempos de entrega habituales?",
        answer:
            "Depende de la complejidad: una landing page o automatización puntual suele completarse en 1 a 2 semanas. Un agente avanzado de WhatsApp con IA o una integración entre sistemas toma de 2 a 3 semanas. Una plataforma web SaaS completa con autenticación y pagos suele entregarse entre 3 y 6 semanas con entregas funcionales semanales.",
    },
    {
        id: "faq-6",
        category: "pricing",
        question: "¿Cómo se estructuran los pagos y presupuestos?",
        answer:
            "Trabajo por proyectos a precio cerrado (sin sorpresas) o por modalidad de sprint/consultoría. Habitualmente divido el proyecto en hitos: 50% al inicio para arquitectura y prototipado, y 50% tras la validación final y puesta en producción. Acepto transferencias bancarias locales e internacionales, y pagos en criptoactivos.",
    },
    {
        id: "faq-7",
        category: "development",
        question: "¿Ofreces soporte y mantenimiento continuo tras el lanzamiento?",
        answer:
            "Sí. Todos los proyectos incluyen un período de garantía post-lanzamiento para ajustes y monitoreo. Además, ofrezco planes mensuales de soporte preventivo, evolución de features, actualización de dependencias y optimización de infraestructura.",
    },
    {
        id: "faq-8",
        category: "development",
        question: "¿Cómo garantizas que la aplicación sea escalable a futuro?",
        answer:
            "Desarrollo siguiendo principios de código limpio (Clean Architecture), tipado estricto con TypeScript, desacoplamiento de servicios y pruebas unitarias. Esto asegura que el código pueda crecer fácilmente y que cualquier otro desarrollador pueda entenderlo sin tener que reescribirlo desde cero.",
    },
];
