/**
 * Single source of truth for site-wide data: identity, contact channels and integrations.
 * Import from here instead of hardcoding emails, phone numbers or URLs in components.
 */
export const SITE = {
    name: "MauroDev",
    url: "https://codewithmauricio.tech",
    tagline: "Desarrollo Full Stack, Automatizaciones & Soluciones con IA",
    description:
        "Desarrollador full stack: aplicaciones web escalables, automatizaciones e integraciones con IA y WhatsApp para empresas.",
    analyticsId: "G-R4GEWJJ1P7",
    author: {
        name: "Mauricio Lores",
        jobTitle: "Desarrollador Full Stack",
        country: "AR",
        city: "Santa Clara del Mar",
        region: "Buenos Aires",
        location: "Santa Clara del Mar, Argentina",
    },
} as const;

export const CONTACT = {
    email: "mauricioloresdev@gmail.com",
    phoneDisplay: "+54 11 2688-2173",
    phoneHref: "tel:+541126882173",
    whatsappNumber: "5491126882173",
} as const;

export const SOCIAL_LINKS = {
    github: "https://github.com/maurolores92",
    linkedin: "https://www.linkedin.com/in/mauriciolores/",
} as const;

/** Public EmailJS identifiers (safe to ship to the browser). */
export const EMAILJS_CONFIG = {
    endpoint: "https://api.emailjs.com/api/v1.0/email/send",
    serviceId: "service_wellod8",
    templateId: "template_dizuau5",
    publicKey: "sy06gLXSaERt67846",
} as const;

export const getWhatsAppUrl = (message: string) =>
    `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const getMailtoUrl = (subject?: string) =>
    subject
        ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`
        : `mailto:${CONTACT.email}`;

/** JSON-LD shared by every page: the person behind the site and the service they offer. */
export const buildSiteSchema = () => {
    const personId = `${SITE.url}/#person`;

    return [
        {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": personId,
            name: SITE.author.name,
            alternateName: SITE.name,
            jobTitle: SITE.author.jobTitle,
            url: SITE.url,
            email: `mailto:${CONTACT.email}`,
            address: {
                "@type": "PostalAddress",
                addressLocality: SITE.author.city,
                addressRegion: SITE.author.region,
                addressCountry: SITE.author.country,
            },
            sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
            knowsAbout: [
                "Desarrollo web full stack",
                "React",
                "Next.js",
                "Astro",
                "TypeScript",
                "Node.js",
                "NestJS",
                "Automatización de procesos",
                "n8n",
                "Integraciones con IA",
                "WhatsApp Cloud API",
                "Arquitectura de software",
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${SITE.url}/#service`,
            name: `${SITE.name} — Soluciones de Software`,
            description: SITE.description,
            url: SITE.url,
            areaServed: "Worldwide",
            founder: { "@id": personId },
            sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
        },
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE.url}/#website`,
            name: SITE.name,
            url: SITE.url,
            inLanguage: "es-AR",
            publisher: { "@id": personId },
        },
    ];
};
