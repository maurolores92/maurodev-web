import { TECH_ICONS } from "@static/icons";
import type { MarqueeRowConfig, TechLogo } from "./types";

export const LOGOS_TITLE = "Tecnologías y Herramientas";
export const LOGOS_HINT = "Arrastra cada fila para lanzarla y cambiar su dirección.";

/** Frontend, animation and design. */
const FRONTEND_LOGOS: TechLogo[] = [
    { logo: TECH_ICONS.react, name: "React" },
    { logo: TECH_ICONS.nextjs, name: "Next.js" },
    { logo: TECH_ICONS.astro, name: "Astro" },
    { logo: TECH_ICONS.typescript, name: "TypeScript" },
    { logo: TECH_ICONS.javascript, name: "JavaScript" },
    { logo: TECH_ICONS.html5, name: "HTML5" },
    { logo: TECH_ICONS.css3, name: "CSS3" },
    { logo: TECH_ICONS.sass, name: "Sass" },
    { logo: TECH_ICONS.materialUi, name: "Material UI" },
    { logo: TECH_ICONS.bootstrap, name: "Bootstrap" },
    { logo: TECH_ICONS.vite, name: "Vite" },
    { logo: TECH_ICONS.gsap, name: "GSAP" },
    { logo: TECH_ICONS.zod, name: "Zod" },
    { logo: TECH_ICONS.figma, name: "Figma" },
    { logo: TECH_ICONS.photoshop, name: "Adobe Photoshop" },
    { logo: TECH_ICONS.illustrator, name: "Adobe Illustrator" },
    { logo: TECH_ICONS.adobeCreativeCloud, name: "Adobe Creative Cloud" },
];

/** Backend, data, AI and automation. */
const BACKEND_AI_LOGOS: TechLogo[] = [
    { logo: TECH_ICONS.nodejs, name: "Node.js" },
    { logo: TECH_ICONS.nestjs, name: "NestJS" },
    { logo: TECH_ICONS.php, name: "PHP" },
    { logo: TECH_ICONS.postgresql, name: "PostgreSQL" },
    { logo: TECH_ICONS.mysql, name: "MySQL" },
    { logo: TECH_ICONS.mongodb, name: "MongoDB" },
    { logo: TECH_ICONS.redis, name: "Redis" },
    { logo: TECH_ICONS.prisma, name: "Prisma" },
    { logo: TECH_ICONS.supabase, name: "Supabase" },
    { logo: TECH_ICONS.openai, name: "OpenAI" },
    { logo: TECH_ICONS.claude, name: "Claude" },
    { logo: TECH_ICONS.gemini, name: "Gemini" },
    { logo: TECH_ICONS.n8n, name: "n8n" },
    { logo: TECH_ICONS.whatsapp, name: "WhatsApp API" },
];

/** Tooling, deploy, CMS and payments. */
const TOOLS_LOGOS: TechLogo[] = [
    { logo: TECH_ICONS.git, name: "Git" },
    { logo: TECH_ICONS.github, name: "GitHub" },
    { logo: TECH_ICONS.gitlab, name: "GitLab" },
    { logo: TECH_ICONS.docker, name: "Docker" },
    { logo: TECH_ICONS.coolify, name: "Coolify" },
    { logo: TECH_ICONS.vercel, name: "Vercel" },
    { logo: TECH_ICONS.pnpm, name: "pnpm" },
    { logo: TECH_ICONS.eslint, name: "ESLint" },
    { logo: TECH_ICONS.postman, name: "Postman" },
    { logo: TECH_ICONS.terminal, name: "Terminal" },
    { logo: TECH_ICONS.wordpress, name: "WordPress" },
    { logo: TECH_ICONS.elementor, name: "Elementor" },
    { logo: TECH_ICONS.woocommerce, name: "WooCommerce" },
    { logo: TECH_ICONS.stripe, name: "Stripe" },
    { logo: TECH_ICONS.mercadoPago, name: "Mercado Pago" },
    { logo: TECH_ICONS.googleAnalytics, name: "Google Analytics" },
];

export const MARQUEE_ROWS: MarqueeRowConfig[] = [
    { id: "frontend", logos: FRONTEND_LOGOS, direction: -1, speed: 45 },
    { id: "backend-ai", logos: BACKEND_AI_LOGOS, direction: 1, speed: 38 },
    { id: "tools", logos: TOOLS_LOGOS, direction: -1, speed: 42 },
];
