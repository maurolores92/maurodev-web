import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import MuiButton from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { alpha, type Theme } from "@mui/material/styles";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import type { ProjectCardData } from "./types";

const MAX_VISIBLE_STACK = 4;

type ProjectCardProps = {
    project: ProjectCardData;
    /** Heading level for the card title, one below the section heading. */
    titleComponent?: "h2" | "h3";
};

export const ProjectCard: FC<ProjectCardProps> = ({ project, titleComponent = "h3" }) => {
    const caseStudyUrl = `/projects/${project.slug}/`;
    const visibleStack = project.stack.slice(0, MAX_VISIBLE_STACK);
    const hiddenStackCount = project.stack.length - visibleStack.length;

    return (
        <Card
            component="article"
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: "14px",
                overflow: "hidden",
                backgroundColor: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? alpha(theme.palette.background.paper, 0.75)
                        : theme.palette.background.paper,
                transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover, &:focus-within": {
                    transform: "translateY(-6px)",
                    boxShadow: (theme: Theme) =>
                        `0 20px 40px ${alpha(theme.palette.mode === "dark" ? "#000" : theme.palette.primary.main, theme.palette.mode === "dark" ? 0.5 : 0.12)}`,
                    borderColor: "primary.main",
                },
                "&:hover img": { transform: "scale(1.05)" },
            }}
        >
            <Box
                component="a"
                href={caseStudyUrl}
                tabIndex={-1}
                aria-hidden="true"
                sx={{ position: "relative", display: "block", overflow: "hidden", aspectRatio: "16 / 9" }}
            >
                <Box
                    component="img"
                    src={project.image.src}
                    srcSet={project.image.srcSet}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    width={project.image.width}
                    height={project.image.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    sx={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top",
                        transition: "transform 0.4s ease",
                    }}
                />
                <Chip
                    label={project.categoryLabel}
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        bgcolor: (theme: Theme) => alpha(theme.palette.primary.dark, 0.85),
                        color: "primary.contrastText",
                        backdropFilter: "blur(8px)",
                        fontWeight: 600,
                        fontSize: "0.72rem",
                    }}
                />
            </Box>

            <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                <Chip
                    icon={
                        <TrendingUpRoundedIcon sx={{ fontSize: "0.85rem !important", color: "inherit !important" }} />
                    }
                    label={project.impact}
                    size="small"
                    sx={{
                        mb: 1.2,
                        bgcolor: (theme: Theme) => alpha(theme.palette.success.main, 0.12),
                        color: "success.main",
                        border: (theme: Theme) => `1px solid ${alpha(theme.palette.success.main, 0.25)}`,
                        fontWeight: 700,
                        fontSize: "0.72rem",
                    }}
                />
                <Typography
                    component={titleComponent}
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1, fontSize: "1.1rem", color: "text.primary" }}
                >
                    {project.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6, mb: 1.5 }}>
                    {project.summary}
                </Typography>

                <Box
                    component="ul"
                    aria-label="Tecnologías"
                    sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, p: 0, m: 0, listStyle: "none" }}
                >
                    {visibleStack.map((tech) => (
                        <Chip
                            key={tech}
                            component="li"
                            label={tech}
                            size="small"
                            sx={{
                                height: 22,
                                fontSize: "0.7rem",
                                fontWeight: 500,
                                bgcolor: (theme: Theme) => alpha(theme.palette.text.primary, 0.05),
                            }}
                        />
                    ))}
                    {hiddenStackCount > 0 && (
                        <Chip
                            component="li"
                            label={`+${hiddenStackCount}`}
                            size="small"
                            aria-label={`${hiddenStackCount} tecnologías más`}
                            sx={{ height: 22, fontSize: "0.7rem" }}
                        />
                    )}
                </Box>
            </CardContent>

            <CardActions
                disableSpacing
                sx={{ px: 2.5, pb: 2.5, pt: 0, gap: 0.5, "& .MuiButton-root": { whiteSpace: "nowrap", px: 1 } }}
            >
                <MuiButton
                    href={caseStudyUrl}
                    variant="outlined"
                    size="small"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{ flexGrow: 1 }}
                    aria-label={`Ver caso de estudio de ${project.title}`}
                >
                    Ver caso
                </MuiButton>
                {project.url && (
                    <MuiButton
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        endIcon={<OpenInNewRoundedIcon />}
                        aria-label={`${project.urlLabel ?? "Visitar sitio"}: ${project.title} (se abre en una pestaña nueva)`}
                    >
                        {project.urlLabel ?? "Visitar sitio"}
                    </MuiButton>
                )}
                {project.repoUrl && (
                    <IconButton
                        component="a"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        aria-label={`Ver código de ${project.title} en GitHub (se abre en una pestaña nueva)`}
                    >
                        <GitHubIcon fontSize="small" />
                    </IconButton>
                )}
            </CardActions>
        </Card>
    );
};
