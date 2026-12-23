import type { ProjectCategory } from "@data/projects";

/** Serializable project data passed from Astro pages to the React island. */
export type ProjectCardData = {
    slug: string;
    title: string;
    category: ProjectCategory;
    categoryLabel: string;
    summary: string;
    impact: string;
    stack: string[];
    url?: string;
    urlLabel?: string;
    repoUrl?: string;
    image: {
        src: string;
        srcSet?: string;
        width: number;
        height: number;
        alt: string;
    };
};

export type SectionHeadingLevel = "h1" | "h2";
