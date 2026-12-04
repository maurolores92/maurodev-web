import { useMemo, useState } from "react";
import type { ProjectCardData } from "./types";

export const ALL_PROJECTS_FILTER = "all";

export type ProjectFilterOption = {
    value: string;
    label: string;
    count: number;
};

/** Category filter for the project grid; options are derived from the projects themselves. */
export const useProjectFilter = (projects: ProjectCardData[]) => {
    const [activeFilter, setActiveFilter] = useState(ALL_PROJECTS_FILTER);

    const options = useMemo<ProjectFilterOption[]>(() => {
        const counts = new Map<string, ProjectFilterOption>();
        projects.forEach(({ category, categoryLabel }) => {
            const current = counts.get(category);
            counts.set(category, {
                value: category,
                label: categoryLabel,
                count: (current?.count ?? 0) + 1,
            });
        });

        return [
            { value: ALL_PROJECTS_FILTER, label: "Todos", count: projects.length },
            ...counts.values(),
        ];
    }, [projects]);

    const visibleProjects = useMemo(
        () =>
            activeFilter === ALL_PROJECTS_FILTER
                ? projects
                : projects.filter((project) => project.category === activeFilter),
        [projects, activeFilter]
    );

    return { options, activeFilter, setActiveFilter, visibleProjects };
};
