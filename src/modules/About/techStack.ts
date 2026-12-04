export type TechItem = {
    name: string;
    experience: string;
    category: string;
    /** Short decorative watermark shown behind the card. */
    watermark: string;
    url: string;
};

export const TECH_STACK: TechItem[] = [
    { name: "React", experience: "3.5+ años", category: "Frontend", watermark: "REACT", url: "https://react.dev/" },
    { name: "TypeScript", experience: "3+ años", category: "Lenguaje", watermark: "TS", url: "https://www.typescriptlang.org/" },
    { name: "Next.js", experience: "3.5+ años", category: "Full Stack", watermark: "NEXT", url: "https://nextjs.org/" },
    { name: "NestJS", experience: "2+ años", category: "Backend", watermark: "NEST", url: "https://docs.nestjs.com/" },
    { name: "Node.js", experience: "3.5+ años", category: "Backend", watermark: "NODE", url: "https://nodejs.org/" },
    { name: "n8n & Workflows", experience: "2+ años", category: "Automatización", watermark: "N8N", url: "https://n8n.io/" },
    { name: "OpenAI & IA APIs", experience: "2+ años", category: "IA Generativa", watermark: "AI", url: "https://openai.com/" },
    { name: "PostgreSQL & SQL", experience: "3+ años", category: "Database", watermark: "SQL", url: "https://www.postgresql.org/" },
    { name: "Astro.js", experience: "1.5+ años", category: "SSG / Web", watermark: "ASTRO", url: "https://docs.astro.build/" },
    { name: "Material-UI (MUI)", experience: "3+ años", category: "Design System", watermark: "MUI", url: "https://mui.com/" },
    { name: "WordPress & Headless", experience: "4+ años", category: "CMS", watermark: "WP", url: "https://developer.wordpress.org/" },
    { name: "Core Web Vitals & SEO", experience: "3+ años", category: "Performance", watermark: "PERF", url: "https://web.dev/articles/vitals" },
];
