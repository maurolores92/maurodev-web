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
} from "@static/images";

export type ProjectCategory = "web-app" | "ecommerce" | "corporate" | "design";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
    "web-app": "Web App & Dashboard",
    ecommerce: "eCommerce",
    corporate: "Sitio Corporativo",
    design: "Diseño UI/UX",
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
    image: ImageMetadata;
    imageAlt: string;
    /** Extra screenshots shown in the case study ("Sitio web", "Aplicación"...). */
    gallery?: { image: ImageMetadata; alt: string; caption: string }[];
    highlights: string[];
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
            "HelpCopies NOC es la central de telemetría que desarrollé para operar la infraestructura de HelpCopies: un VPS administrado con Coolify donde corren las aplicaciones frontend, backend y las bases de datos de la empresa. Muestra en vivo la salud del servidor y de cada contenedor, detecta errores y accesos sospechosos, y envía alertas en tiempo real por WhatsApp para enterarme de cualquier incidente al instante, sin tener que estar mirando la pantalla.",
        impact: "Monitoreo 24/7 + alertas por WhatsApp",
        stack: ["NestJS", "Next.js", "React", "TypeScript", "Material UI", "WebSockets", "Docker", "Coolify", "WhatsApp API"],
        image: NocWallboard,
        imageAlt: "Wallboard de HelpCopies NOC con salud global, CPU y RAM del VPS y consumo por contenedor",
        gallery: [
            {
                image: NocCyberSoc,
                alt: "Panel Cyber-SOC de HelpCopies NOC con mapa de accesos por país, IPs públicas, errores 4xx/5xx y logins fallidos",
                caption: "Cyber-SOC & Radar de Seguridad: accesos geolocalizados por país e IP, errores 4xx/5xx y logins fallidos por aplicación",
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
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export const getProjectBySlug = (slug: string) =>
    PROJECTS.find((project) => project.slug === slug);

const dateFormatter = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric" });

/** "2025-08-01" → "agosto de 2025" */
export const formatProjectDate = (isoDate: string) =>
    dateFormatter.format(new Date(`${isoDate}T12:00:00`));
