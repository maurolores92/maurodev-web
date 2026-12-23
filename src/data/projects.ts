import type { ImageMetadata } from "astro";
import {
    TECHapp,
    thewinenation,
    Sagcomstore,
    BlueWaveEnergy,
    ViaViajes,
    SolarComfortUSA,
    PreferredEnergyPower,
    Allsafebackflow,
    HelpScanWeb,
    HelpScanApp,
    NocWallboard,
    NocCyberSoc,
    KanbanBoard,
    KanbanBoardTask,
    RbacAuth,
    RbacAuthAudit,
    VpsMonitor,
    PdfSummarizer,
    CvAnalyzer,
    SmartCrm,
    SmartCrmPanel,
    WhatsappHelpdesk,
    WhatsappHelpdeskPanel,
    AiPostGenerator,
} from "@static/images";

export type ProjectCategory = "web-app" | "ecommerce" | "corporate" | "design" | "own";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
    "web-app": "Web App & Dashboard",
    ecommerce: "eCommerce",
    corporate: "Sitio Corporativo",
    design: "Diseño UI/UX",
    own: "Proyecto Propio",
};

export type Project = {
    slug: string;
    title: string;
    client: string;
    category: ProjectCategory;
    /** One-line summary for cards and meta descriptions. */
    summary: string;
    /** Longer context for the case study page. */
    description: string;
    /** Short headline metric shown on cards. */
    impact: string;
    stack: string[];
    /** ISO date (YYYY-MM-DD). Optional: the "Fecha" row is hidden when missing. */
    date?: string;
    /** Public link. Optional: projects without one (private apps) hide the "Visitar" button. */
    url?: string;
    urlLabel?: string;
    /** Public repositories. The first one is linked from the card. */
    repos?: { label: string; url: string }[];
    image: ImageMetadata;
    imageAlt: string;
    /** Extra screenshots shown in the case study ("Sitio web", "Aplicación"...). */
    gallery?: { image: ImageMetadata; alt: string; caption: string }[];
    highlights: string[];
    /** Client results, or technical decisions for own projects. */
    results: string[];
    featured?: boolean;
};

export const PROJECTS: Project[] = [
    {
        slug: "helpscan",
        title: "HelpScan",
        client: "HelpCopies SRL",
        category: "web-app",
        summary:
            "SaaS multiempresa que recibe facturas, remitos y recibos por correo, WhatsApp, Telegram, escáneres HP o API, y los procesa con OCR e IA.",
        description:
            "HelpScan es una plataforma SaaS multiempresa de HelpCopies SRL para que las empresas tengan su administración al día sin cargar comprobantes a mano. Desarrollé tanto el sitio web del producto como la aplicación: los documentos llegan por correo, WhatsApp, Telegram, escáneres HP (FTP/SFTP) o API; un motor de OCR híbrido con inteligencia artificial los ordena, valida y extrae cada dato, y quedan listos para buscar o pasar al ERP del cliente.",
        impact: "OCR + IA: cero carga manual",
        stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "SFTP", "OCR", "IA", "Material UI"],
        url: "https://helpscan.com.ar/",
        urlLabel: "Visitar sitio",
        image: HelpScanWeb,
        imageAlt: "Sitio web de HelpScan: administración al día sin cargar comprobantes a mano",
        gallery: [
            {
                image: HelpScanApp,
                alt: "Dashboard de la aplicación HelpScan con documentos procesados, usuarios, espacio y canales de ingreso",
                caption: "Aplicación: dashboard con el motor de ingesta (OCR híbrido + SFTP), métricas y canales de ingreso",
            },
        ],
        highlights: [
            "Sitio web del producto orientado a captar demostraciones y aplicación web completa",
            "Ingesta multicanal: correo, WhatsApp, Telegram, escáneres HP ScanJet por FTP/SFTP y API",
            "Motor de OCR híbrido + IA que clasifica, valida y extrae los datos de cada comprobante",
            "Gestión documental de compras (recibidos), ventas (emitidos), clientes y proveedores",
            "Compatible con los ERPs del cliente: Tango, Bejerman, SAP, Softland, Colppy, Odoo o sistemas propios",
            "Arquitectura multiempresa con planes, usuarios, roles y permisos (RBAC) y auditoría",
            "Dashboard en Next.js, React y Material UI con modo oscuro y notificaciones",
        ],
        results: [
            "Comprobantes procesados automáticamente, sin descargar ni tipear datos",
            "Información lista para buscar o exportar al sistema contable del cliente",
            "Trazabilidad completa: cada acción queda auditada por empresa y usuario",
        ],
        featured: true,
    },
    {
        slug: "helpcopies-noc",
        title: "HelpCopies NOC",
        client: "HelpCopies SRL (herramienta interna)",
        category: "web-app",
        summary:
            "Centro de monitoreo en tiempo real del VPS: apps, bases de datos, CPU/RAM, accesos por país e IP, errores 4xx/5xx y alertas por WhatsApp.",
        description:
            "HelpCopies NOC es la central de telemetría que desarrollé para operar la infraestructura de HelpCopies: un VPS administrado con Coolify donde corren las aplicaciones frontend, backend y las bases de datos de la empresa. Muestra en vivo la salud del servidor y de cada contenedor, detecta errores y accesos sospechosos, y envía alertas en tiempo real por WhatsApp para enterarme de cualquier incidente al instante, sin tener que estar mirando la pantalla. El panel real es privado; para probarlo hay una demo pública, VPS Monitor, con datos inventados y el usuario ya cargado.",
        impact: "Monitoreo 24/7 + alertas por WhatsApp",
        stack: ["NestJS", "Next.js", "React", "TypeScript", "Material UI", "WebSockets", "Docker", "Coolify", "WhatsApp API"],
        url: "https://vps-monitor-livid.vercel.app",
        urlLabel: "Ver demo",
        repos: [{ label: "Código de la demo", url: "https://github.com/maurolores92/vps-monitor" }],
        image: NocWallboard,
        imageAlt: "Wallboard de HelpCopies NOC con salud global, CPU y RAM del VPS y consumo por contenedor",
        gallery: [
            {
                image: NocCyberSoc,
                alt: "Panel Cyber-SOC de HelpCopies NOC con mapa de accesos por país, IPs públicas, errores 4xx/5xx y logins fallidos",
                caption: "Cyber-SOC & Radar de Seguridad: accesos geolocalizados por país e IP, errores 4xx/5xx y logins fallidos por aplicación",
            },
            {
                image: VpsMonitor,
                alt: "Pantalla principal de la demo VPS Monitor con el estado de un servidor de ejemplo",
                caption: "Demo pública (VPS Monitor), con datos inventados",
            },
        ],
        highlights: [
            "Wallboard en tiempo real (WebSockets) con índice de salud global, CPU, RAM y red del VPS",
            "Consumo de CPU y RAM por contenedor de cada aplicación frontend, backend y base de datos",
            "Monitoreo de las bases de datos PostgreSQL y del estado de los contenedores en Coolify",
            "Cyber-SOC: mapa geográfico de accesos por país e IP pública y detección de logins fallidos",
            "Registro y filtrado de errores 400 y 500 por aplicación, con opción para omitir el ruido 4xx",
            "Alertas automáticas en tiempo real por WhatsApp ante incidentes",
            "Modo NOC / TV adaptable a pantalla grande, tablet y celular",
        ],
        results: [
            "Visibilidad completa de la infraestructura desde un solo panel",
            "Detección temprana de errores, caídas y accesos sospechosos",
            "Respuesta inmediata a incidentes gracias a las alertas por WhatsApp",
        ],
        featured: true,
    },
    {
        slug: "the-wine-nation",
        title: "The Wine Nation",
        client: "The Wine Nation",
        category: "ecommerce",
        summary:
            "Tienda online de vinos premium con Next.js y SSR, enfocada en velocidad y experiencia de compra.",
        description:
            "Tienda online desarrollada para una marca de vinos premium, enfocada en rendimiento, experiencia de compra y gestión eficiente de productos.",
        impact: "+40% conversiones",
        stack: ["Next.js", "TypeScript", "Styled Components", "PHP", "MySQL"],
        date: "2024-01-01",
        url: "https://thewinenation.com/",
        urlLabel: "Visitar sitio",
        image: thewinenation,
        imageAlt: "Captura del eCommerce de The Wine Nation",
        highlights: [
            "eCommerce responsive optimizado para SEO",
            "Checkout seguro e integrado",
            "Gestión dinámica de productos",
            "Arquitectura escalable con MySQL",
            "Optimización de rendimiento con SSR",
        ],
        results: [
            "+50% de mejora en velocidad de carga",
            "+40% de aumento en conversiones",
            "Mayor estabilidad en gestión de stock",
        ],
        featured: true,
    },
    {
        slug: "preferred-energy-power",
        title: "Preferred Energy Power",
        client: "Preferred Energy Power",
        category: "corporate",
        summary:
            "Sitio corporativo de energía solar con calculadora de ahorro y formularios de cotización inteligentes.",
        description:
            "Sitio web corporativo desarrollado para una empresa de energía solar enfocada en instalación de paneles, consultoría energética y captación de clientes potenciales.",
        impact: "+80% leads",
        stack: ["WordPress", "PHP", "Elementor", "JavaScript", "Google Analytics", "SEO local"],
        date: "2025-08-01",
        url: "https://preferredenergypower.com/",
        urlLabel: "Visitar sitio",
        image: PreferredEnergyPower,
        imageAlt: "Captura del sitio de Preferred Energy Power",
        highlights: [
            "Diseño corporativo responsive",
            "Formularios de cotización inteligentes",
            "Calculadora de ahorro energético",
            "Optimización SEO local",
            "Integración con Google Analytics",
        ],
        results: [
            "+80% en generación de leads",
            "+65% en solicitudes de cotización",
            "Mayor presencia y credibilidad digital",
        ],
    },
    {
        slug: "solar-comfort-usa",
        title: "Solar Comfort USA",
        client: "Solar Comfort USA",
        category: "corporate",
        summary:
            "Sitio bilingüe EN/ES para una empresa de servicios solares en EE.UU., orientado a captar leads.",
        description:
            "Sitio web corporativo desarrollado para una empresa de servicios solares y eléctricos en Estados Unidos, enfocado en captación de clientes, posicionamiento local y presencia profesional.",
        impact: "+45% conversión de leads",
        stack: ["WordPress", "PHP", "Elementor", "TranslatePress", "JavaScript", "SEO local"],
        date: "2026-04-01",
        url: "https://solarcomfortusa.com/",
        urlLabel: "Visitar sitio",
        image: SolarComfortUSA,
        imageAlt: "Captura del sitio de Solar Comfort USA",
        highlights: [
            "Diseño responsive corporativo",
            "Sistema multilenguaje EN/ES",
            "Formularios de cotización",
            "Optimización SEO local",
            "Integración con Google Analytics",
        ],
        results: [
            "Mejora de presencia digital",
            "Aumento en captación de leads",
            "Plataforma preparada para futuras campañas de marketing",
        ],
    },
    {
        slug: "sagcom-store",
        title: "Sagcom Store",
        client: "Sagcom Store",
        category: "ecommerce",
        summary:
            "eCommerce de tecnología y hogar con catálogo autoadministrable y foco en conversión.",
        description:
            "Tienda online desarrollada para un comercio digital de tecnología y productos para el hogar, enfocada en experiencia de usuario, conversión y administración autónoma.",
        impact: "+30% tráfico orgánico",
        stack: ["WordPress", "WooCommerce", "PHP", "Astro", "Google Analytics"],
        date: "2025-01-30",
        url: "https://sagcomstore.com/",
        urlLabel: "Visitar sitio",
        image: Sagcomstore,
        imageAlt: "Captura de la tienda online de Sagcom Store",
        highlights: [
            "eCommerce responsive y optimizado para SEO",
            "Gestión autoadministrable de productos y stock",
            "Formularios automatizados de contacto",
            "Integración con Google Analytics",
            "Diseño adaptable a la identidad visual de la marca",
        ],
        results: [
            "+30% de aumento en tráfico orgánico",
            "Reducción de consultas manuales",
            "Mayor autonomía en gestión del catálogo",
        ],
    },
    {
        slug: "via-viajes",
        title: "VIA.AR Turismo",
        client: "VIA.AR",
        category: "corporate",
        summary:
            "Plataforma para una agencia de turismo, optimizada para SEO, conversión y gestión autónoma de contenido.",
        description:
            "Plataforma web desarrollada para una agencia de turismo enfocada en experiencias personalizadas, optimizada para conversión, posicionamiento SEO y gestión autónoma de contenido.",
        impact: "+25% formularios recibidos",
        stack: ["WordPress", "Elementor", "PHP", "WPForms", "SEO"],
        date: "2025-05-01",
        url: "https://viaviajes.tur.ar/",
        urlLabel: "Visitar sitio",
        image: ViaViajes,
        imageAlt: "Captura del sitio de la agencia VIA.AR Turismo",
        highlights: [
            "Diseño responsive y navegación intuitiva",
            "Optimización SEO y mejora de rendimiento",
            "Formularios de contacto integrados",
            "Panel autoadministrable para el cliente",
            "Estructura optimizada para paquetes y destinos",
        ],
        results: [
            "+40% de mejora en velocidad de carga",
            "+25% de aumento en formularios recibidos",
            "Mayor visibilidad en búsquedas locales",
        ],
    },
    {
        slug: "blue-wave-energy",
        title: "Blue Wave Energy",
        client: "Blue Wave Energy",
        category: "corporate",
        summary:
            "Sitio institucional de energía solar enfocado en presencia profesional, SEO y captación de clientes.",
        description:
            "Sitio web institucional desarrollado para una empresa de energía solar, enfocado en presencia profesional, captación de clientes y posicionamiento SEO.",
        impact: "+50% velocidad de carga",
        stack: ["WordPress", "PHP", "Astro", "HTML", "CSS", "SEO"],
        date: "2025-02-22",
        url: "https://bluewave-energy.com/",
        urlLabel: "Visitar sitio",
        image: BlueWaveEnergy,
        imageAlt: "Captura del sitio de Blue Wave Energy",
        highlights: [
            "Diseño responsive alineado a la marca",
            "Optimización SEO y mejora de rendimiento",
            "Formularios de contacto integrados",
            "Panel autoadministrable para gestión de contenido",
            "Integración con Google Analytics",
        ],
        results: [
            "+50% de mejora en velocidad de carga",
            "Mayor visibilidad en buscadores",
            "Incremento en solicitudes de contacto",
        ],
    },
    {
        slug: "all-safe-backflow",
        title: "All Safe Backflow",
        client: "All Safe Backflow",
        category: "corporate",
        summary:
            "Sitio corporativo con landing pages de conversión y SEO local para servicios de backflow.",
        description:
            "Sitio web corporativo desarrollado para una empresa especializada en servicios de backflow, enfocado en presencia profesional, captación de clientes y posicionamiento local.",
        impact: "Más consultas online",
        stack: ["WordPress", "PHP", "Elementor", "JavaScript", "SEO local"],
        date: "2025-03-01",
        url: "https://allsafebackflow.com/",
        urlLabel: "Visitar sitio",
        image: Allsafebackflow,
        imageAlt: "Captura del sitio de All Safe Backflow",
        highlights: [
            "Diseño corporativo responsive",
            "Formularios de contacto y cotización",
            "Landing pages optimizadas para conversión",
            "Optimización SEO local",
            "Integración con Google Analytics",
        ],
        results: [
            "Mayor generación de consultas online",
            "Mejor posicionamiento local",
            "Incremento en credibilidad digital",
        ],
    },
    {
        slug: "techapp",
        title: "TECHapp",
        client: "Caso de estudio propio",
        category: "design",
        summary:
            "Caso de estudio de diseño UI/UX: interfaces intuitivas para una app de conectividad.",
        description:
            "TECHapp es un caso de estudio de diseño de interfaz que explora una selección de pantallas intuitivas y atractivas, centradas en mejorar la experiencia del usuario.",
        impact: "Caso de estudio UI/UX",
        stack: ["Figma", "Adobe Illustrator", "Mockups"],
        date: "2024-01-01",
        url: "https://www.behance.net/gallery/173915989/TECHapp-Conexion-total",
        urlLabel: "Ver en Behance",
        image: TECHapp,
        imageAlt: "Pantallas de la app TECHapp diseñadas en Figma",
        highlights: [
            "Diseño de interfaces en Figma",
            "Piezas gráficas en Adobe Illustrator",
            "Mockups de presentación",
        ],
        results: ["Interfaces intuitivas orientadas a mejorar la experiencia de usuario"],
    },
    // Own projects published on GitHub, always after the client work.
    {
        slug: "kanban-board",
        title: "Kanban Board",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Tableros para equipos con cambios en tiempo real, permisos por rol, menciones y tareas generadas con IA. La demo funciona sin registro.",
        description:
            "Aplicación para organizar el trabajo de un equipo en tableros. Las tareas se arrastran entre columnas, los cambios de otras personas aparecen sin recargar y cada rol define qué puede hacer cada uno. La demo corre completa en el navegador, con datos de ejemplo.",
        impact: "Demo sin registro",
        stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Socket.IO", "Material UI"],
        url: "https://kanban-board-front-wheat.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Código de la interfaz", url: "https://github.com/maurolores92/kanban-board-front" },
            { label: "Código de la API", url: "https://github.com/maurolores92/kanban-board-back" },
        ],
        image: KanbanBoard,
        imageAlt: "Tablero Kanban en modo oscuro con tareas agrupadas en columnas",
        gallery: [
            {
                image: KanbanBoardTask,
                alt: "Detalle de una tarea con comentarios",
                caption: "Detalle de una tarea, con comentarios y menciones",
            },
        ],
        highlights: [
            "Arrastre de tareas y columnas con mouse, pantalla táctil o teclado",
            "Cambios del equipo en tiempo real, sin recargar la página",
            "Comentarios con respuestas y menciones que generan notificaciones",
            "Tableros, columnas y tareas sugeridas con IA",
            "Permisos definidos uno por uno para cada rol",
        ],
        results: [
            "El cambio se ve al instante y, si la API falla, el tablero vuelve a su estado anterior",
            "Pruebas unitarias y de navegador que se ejecutan en cada cambio",
            "Modo demo que funciona sin backend",
        ],
        featured: true,
    },
    {
        slug: "rbac-auth",
        title: "RBAC Auth",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Panel para administrar usuarios, roles a medida y permisos, con auditoría y cierre de sesiones a distancia. La demo funciona sin registro.",
        description:
            'Base de usuarios y permisos para sistemas con varios equipos. Permite crear roles a medida, comparar qué puede hacer cada uno y revisar quién cambió qué. En la demo, el botón "Ver como" muestra la aplicación con los permisos de cada persona.',
        impact: "Demo sin registro",
        stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Material UI"],
        url: "https://rbac-auth-system-front.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Código de la interfaz", url: "https://github.com/maurolores92/rbac-auth-system-front" },
            { label: "Código de la API", url: "https://github.com/maurolores92/rbac-auth-system-backend" },
        ],
        image: RbacAuth,
        imageAlt: "Pantalla de roles y permisos de RBAC Auth",
        gallery: [
            {
                image: RbacAuthAudit,
                alt: "Registro de auditoría de RBAC Auth en modo oscuro",
                caption: "Auditoría de ingresos y cambios",
            },
        ],
        highlights: [
            "Alta, edición y activación de usuarios, con búsqueda y filtros",
            "Roles a medida, con una tabla que compara los permisos de todos",
            "Auditoría de ingresos y cambios, con el detalle de qué se modificó",
            "Cierre de sesiones abiertas en otros dispositivos",
            "Gestión de varios equipos desde un superadministrador",
        ],
        results: [
            "El token de acceso vive solo en memoria y la sesión se recupera con una cookie que JavaScript no puede leer",
            "La demo aplica las mismas reglas de permisos que la API",
            "Pruebas unitarias y de navegador que se ejecutan en cada cambio",
        ],
        featured: true,
    },
    {
        slug: "pdf-summarizer",
        title: "PDF Summarizer",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Resume documentos PDF con IA y responde preguntas con citas que abren la página de donde sale cada dato.",
        description:
            "Resume un PDF y permite hacerle preguntas. Cada afirmación enlaza a su página de origen, que se abre junto al texto, para comprobar la respuesta en lugar de confiar a ciegas en la IA.",
        impact: "Respuestas con citas verificables",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PDF.js", "Groq"],
        url: "https://ai-pdf-summarizer-one-omega.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Ver código", url: "https://github.com/maurolores92/ai-pdf-summarizer" },
        ],
        image: PdfSummarizer,
        imageAlt: "Pantalla de inicio de PDF Summarizer",
        highlights: [
            "Resumen breve, por puntos clave o detallado por secciones",
            "Preguntas sobre todo el documento, con respuestas citadas",
            "Respuestas en vivo que se pueden detener en cualquier momento",
            "Descarga del resumen en Markdown",
        ],
        results: [
            "El archivo no sale del navegador: al servidor solo viaja el texto necesario",
            "En documentos largos, el límite se reparte entre todas las páginas y se avisa si el resumen es parcial",
            "Código abierto con licencia MIT",
        ],
        featured: true,
    },
    {
        slug: "cv-analyzer",
        title: "CV Analyzer",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Marca sobre el propio PDF qué mejorar en un currículum, propone cómo reescribirlo y lo compara con una oferta de empleo.",
        description:
            "Analiza un currículum con IA y numera cada corrección en el lugar exacto del PDF. Muestra lo que dice hoy y una alternativa, con espacios para completar en lugar de datos inventados.",
        impact: "Correcciones sobre el propio PDF",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PDF.js", "Groq"],
        url: "https://ai-cv-analyzer-blue.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Ver código", url: "https://github.com/maurolores92/ai-cv-analyzer" },
        ],
        image: CvAnalyzer,
        imageAlt: "Pantalla de inicio de CV Analyzer",
        highlights: [
            "Correcciones numeradas y subrayadas sobre el PDF original",
            "Puntaje de estructura, logros, claridad y relevancia",
            "Comparación con una oferta: palabras clave presentes y faltantes",
            "Descarga del informe en Markdown",
        ],
        results: [
            "Cada cita de la IA se busca en el PDF para comprobar que existe",
            "Las respuestas del modelo se validan con un esquema estricto",
            "Código abierto con licencia MIT",
        ],
    },
    {
        slug: "smart-crm",
        title: "Smart CRM",
        client: "Proyecto propio",
        category: "own",
        summary:
            "CRM para seguir oportunidades de venta en un tablero, desde el primer contacto hasta el cierre.",
        description:
            "Panel para ordenar el seguimiento comercial: cada oportunidad es una tarjeta que avanza por etapas, con su historial de notas, llamadas, reuniones y tareas. Es un proyecto en desarrollo.",
        impact: "En desarrollo",
        stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Material UI"],
        url: "https://smart-crm-platform-front.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Código de la interfaz", url: "https://github.com/maurolores92/smart-crm-platform-front" },
            { label: "Código de la API", url: "https://github.com/maurolores92/smart-crm-platform-back" },
        ],
        image: SmartCrm,
        imageAlt: "Pipeline de Smart CRM con las oportunidades agrupadas por etapa",
        gallery: [
            {
                image: SmartCrmPanel,
                alt: "Panel de Smart CRM con el resumen de oportunidades y tareas",
                caption: "Panel con oportunidades por etapa, vencimientos y última actividad",
            },
        ],
        highlights: [
            "Tablero de ventas con cinco etapas, de nuevo a cerrado",
            "Listado con búsqueda, filtros por estado y prioridad, y responsable",
            "Registro de notas, llamadas, reuniones y correos",
            "Tareas con prioridad, vencimiento y oportunidad asociada",
        ],
        results: [
            "Demo pública que funciona en el navegador, con datos inventados y sin registro",
            "Todas las vistas trabajan con datos de la API",
            "Pruebas, control de tipos y compilación en cada cambio",
        ],
    },
    {
        slug: "whatsapp-helpdesk",
        title: "WhatsApp Helpdesk",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Atención por WhatsApp con IA que responde consultas, crea tickets y deriva a una persona cuando hace falta.",
        description:
            "Aplicación propia de atención al cliente, preparada para trabajar con varias empresas. La IA responde las consultas por WhatsApp y el equipo sigue todo desde un mismo lugar: conversaciones, tickets, pedidos de insumos y lecturas de contadores. Hoy está con HelpCopies, una empresa de servicio técnico de impresoras, y se puede adaptar a otros negocios.",
        impact: "IA y personas en el mismo chat",
        stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "WhatsApp API", "Gemini", "Material UI"],
        url: "https://whatsapp-ai-helpdesk.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Código de la interfaz", url: "https://github.com/maurolores92/multitenant-whatsapp-ai-helpdesk-frontend" },
            { label: "Código de la API", url: "https://github.com/maurolores92/multitenant-whatsapp-ai-helpdesk-backend" },
        ],
        image: WhatsappHelpdesk,
        imageAlt: "Chat de WhatsApp Helpdesk donde la IA creó un ticket y derivó la conversación a una persona",
        gallery: [
            {
                image: WhatsappHelpdeskPanel,
                alt: "Panel de Soporte Técnico con chats en curso, tickets y conversaciones por día",
                caption: "Panel con chats en curso, tickets y conversaciones de los últimos 30 días (datos inventados)",
            },
        ],
        highlights: [
            "Conversaciones que una persona puede tomar y devolver después a la IA",
            "Tickets de soporte y pedidos de insumos creados desde el chat",
            "Pedido mensual de lecturas de contadores con mensajes programados",
            "Permisos por módulo y acción para cada operador",
        ],
        results: [
            "Demo pública que funciona en el navegador, con datos inventados y sin registro",
            "Varias empresas en una instalación, cada una con sus usuarios, clientes y líneas de WhatsApp",
            "Cada módulo tiene su propia línea de WhatsApp y su propia IA",
            "Pruebas, control de tipos y compilación en cada cambio",
        ],
    },
    {
        slug: "ai-post-generator",
        title: "AI Post Generator",
        client: "Proyecto propio",
        category: "own",
        summary:
            "Escribe publicaciones para LinkedIn, X, Instagram y Facebook según el tono y el límite de cada red.",
        description:
            "A partir de una idea, genera un texto adaptado a la red elegida, con sus hashtags y el control de caracteres. Permite definir el tono, la extensión y el público, y pedir otra versión con un clic.",
        impact: "Una idea, cuatro redes",
        stack: ["Next.js", "React", "TypeScript", "Material UI", "Zod", "Groq"],
        url: "https://ai-post-generator-zeta.vercel.app",
        urlLabel: "Ver demo",
        repos: [
            { label: "Ver código", url: "https://github.com/maurolores92/ai-post-generator" },
        ],
        image: AiPostGenerator,
        imageAlt: "AI Post Generator con un post para LinkedIn generado a partir de una idea",
        highlights: [
            "Reglas propias para LinkedIn, X, Instagram y Facebook",
            "Vista previa con medidor de caracteres según cada red",
            "Copia, descarga en texto y nuevas versiones con un clic",
            "Historial de los últimos 10 posts en el navegador",
        ],
        results: [
            "La clave de la IA queda en el servidor y nunca llega al navegador",
            "Las respuestas del modelo se validan antes de mostrarse",
            "Límite de pedidos por visitante para cuidar el uso",
        ],
    },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export const getProjectBySlug = (slug: string) =>
    PROJECTS.find((project) => project.slug === slug);

const dateFormatter = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric" });

/** "2025-08-01" → "agosto de 2025" */
export const formatProjectDate = (isoDate: string) =>
    dateFormatter.format(new Date(`${isoDate}T12:00:00`));
