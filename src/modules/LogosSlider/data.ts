import { TECH_ICONS } from "@static/icons";

export type TechLogo = {
    logo: ImageMetadata;
    name: string;
};

/** First row: languages, frameworks and data. */
export const LogosSliderData: TechLogo[] = [
    { logo: TECH_ICONS.react, name: "React" },
    { logo: TECH_ICONS.nextjs, name: "Next.js" },
    { logo: TECH_ICONS.typescript, name: "TypeScript" },
    { logo: TECH_ICONS.javascript, name: "JavaScript" },
    { logo: TECH_ICONS.nodejs, name: "Node.js" },
    { logo: TECH_ICONS.postgresql, name: "PostgreSQL" },
    { logo: TECH_ICONS.mysql, name: "MySQL" },
    { logo: TECH_ICONS.mongodb, name: "MongoDB" },
    { logo: TECH_ICONS.materialUi, name: "Material UI" },
    { logo: TECH_ICONS.html5, name: "HTML5" },
    { logo: TECH_ICONS.css3, name: "CSS3" },
    { logo: TECH_ICONS.sass, name: "Sass" },
    { logo: TECH_ICONS.bootstrap, name: "Bootstrap" },
];

/** Second row: tooling, design and platforms. */
export const LogosSliderData2: TechLogo[] = [
    { logo: TECH_ICONS.git, name: "Git" },
    { logo: TECH_ICONS.github, name: "GitHub" },
    { logo: TECH_ICONS.gitlab, name: "GitLab" },
    { logo: TECH_ICONS.npm, name: "npm" },
    { logo: TECH_ICONS.eslint, name: "ESLint" },
    { logo: TECH_ICONS.postman, name: "Postman" },
    { logo: TECH_ICONS.terminal, name: "Terminal" },
    { logo: TECH_ICONS.wordpress, name: "WordPress" },
    { logo: TECH_ICONS.googleAnalytics, name: "Google Analytics" },
    { logo: TECH_ICONS.figma, name: "Figma" },
    { logo: TECH_ICONS.photoshop, name: "Adobe Photoshop" },
    { logo: TECH_ICONS.illustrator, name: "Adobe Illustrator" },
    { logo: TECH_ICONS.adobeCreativeCloud, name: "Adobe Creative Cloud" },
];
