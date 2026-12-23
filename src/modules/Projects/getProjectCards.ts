import { getImage } from "astro:assets";
import { PROJECT_CATEGORY_LABELS, type Project } from "@data/projects";
import type { ProjectCardData } from "./types";

const CARD_IMAGE_WIDTHS = [400, 720];

/**
 * Builds the card data for the Projects island, with responsive WebP thumbnails
 * generated at build time (runs only in .astro files).
 */
export const getProjectCards = (projects: Project[]): Promise<ProjectCardData[]> =>
    Promise.all(
        projects.map(async (project) => {
            const thumbnail = await getImage({
                src: project.image,
                width: 720,
                widths: CARD_IMAGE_WIDTHS,
                format: "webp",
                quality: 75,
            });

            return {
                slug: project.slug,
                title: project.title,
                category: project.category,
                categoryLabel: PROJECT_CATEGORY_LABELS[project.category],
                summary: project.summary,
                impact: project.impact,
                stack: project.stack,
                url: project.url,
                urlLabel: project.urlLabel,
                repoUrl: project.repos?.[0]?.url,
                image: {
                    src: thumbnail.src,
                    srcSet: thumbnail.srcSet.attribute,
                    width: Number(thumbnail.attributes.width ?? 720),
                    height: Number(thumbnail.attributes.height ?? 405),
                    alt: project.imageAlt,
                },
            };
        })
    );
