import { type FC } from "react";
import { Container } from "@components/Container";
import * as S from "./styled";
import { GRID_ITEMS, Reveal } from "@utils/animations/Reveal";
import { Button } from "@components/Button";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectsCta } from "./ProjectsCta";
import { useProjectFilter } from "./useProjectFilter";
import type { ProjectCardData, SectionHeadingLevel } from "./types";

type ProjectsProps = {
    projects: ProjectCardData[];
    headingLevel?: SectionHeadingLevel;
    /** Show category filters (full projects page). */
    showFilters?: boolean;
    /** Show the "see all projects" link (home preview). */
    showAllLink?: boolean;
};

export const Projects: FC<ProjectsProps> = ({
    projects,
    headingLevel = "h2",
    showFilters = false,
    showAllLink = false,
}) => {
    const { options, activeFilter, setActiveFilter, visibleProjects } = useProjectFilter(projects);
    const Heading = headingLevel;

    return (
        <ThemeRegistry>
            <S.ProjectsStyled id="proyectos" aria-labelledby="projects-title">
                <Container>
                    <S.ProjectHeading>
                        <Reveal variant="mask">
                            <Heading id="projects-title">Proyectos & Casos de Éxito</Heading>
                            <p>
                                Plataformas web, eCommerce y aplicaciones a medida que desarrollé
                                para clientes de Argentina y Estados Unidos. Cada caso incluye el
                                contexto, el stack y los resultados obtenidos. También hay proyectos
                                propios, con el código en GitHub y demos para probar.
                            </p>
                        </Reveal>
                    </S.ProjectHeading>

                    {showFilters && (
                        <ProjectFilters
                            options={options}
                            activeFilter={activeFilter}
                            onChange={setActiveFilter}
                        />
                    )}

                    <Reveal variant="up" stagger={GRID_ITEMS}>
                        <S.ProjectsContent aria-live="polite">
                            {visibleProjects.map((project) => (
                                <ProjectCard
                                    key={project.slug}
                                    project={project}
                                    titleComponent={headingLevel === "h1" ? "h2" : "h3"}
                                />
                            ))}
                        </S.ProjectsContent>
                    </Reveal>

                    {showAllLink && (
                        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                            <Button
                                link="/projects/"
                                variant="outlined"
                                size="large"
                                endIcon={<ArrowForwardRoundedIcon />}
                            >
                                Ver todos los proyectos
                            </Button>
                        </Box>
                    )}
                </Container>

                <ProjectsCta />
            </S.ProjectsStyled>
        </ThemeRegistry>
    );
};
