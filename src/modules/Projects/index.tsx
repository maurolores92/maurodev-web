import { type FC, useMemo } from "react";
import { Container } from "@components/Container";
import * as S from "./styled";
import { ImageModal } from "@components/ImageModal";
import { FadeIn } from "@utils/animations/FadeIn";
import { Button } from "@components/Button";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

type ProjectsProps = {
    data: {
        title: string;
        image: {
            src: string;
            width: number;
            height: number;
            alt: string;
        };
        links: {
            title: string;
            link: string;
        }[];
        extraInfo: {
            title: string;
            description: string;
        }[];
        content: string;
    }[];
};

export const Projects: FC<ProjectsProps> = ({ data }) => {
    const slides = useMemo(
        () =>
            data.map((project, index) => (
                <ImageModal
                    key={index}
                    title={project.title}
                    image={project.image}
                    links={project.links}
                    extraInfo={project.extraInfo}
                    content={project.content}
                />
            )),
        [data]
    );

    return (
        <ThemeRegistry>
            <S.ProjectsStyled>
                <Container>
                    <S.ProjectHeading>
                        <FadeIn>
                            <h2>Proyectos & Soluciones Destacadas</h2>
                            <p>
                                Plataformas web empresariales, sistemas SaaS y aplicaciones
                                a medida. Cada desarrollo refleja nuestro estándar de
                                ingeniería: arquitectura limpia, rendimiento superior y
                                experiencia de usuario intuitiva.
                            </p>
                        </FadeIn>
                    </S.ProjectHeading>

                    <S.ProjectsContent>{slides}</S.ProjectsContent>

                    {data.length <= 6 && (
                        <FadeIn>
                            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                                <Button
                                    link="/projects"
                                    variant="outlined"
                                    size="large"
                                    endIcon={<ArrowForwardRoundedIcon />}
                                >
                                    Ver Más Proyectos
                                </Button>
                            </Box>
                        </FadeIn>
                    )}
                </Container>

                <Box
                    sx={{
                        mt: 6,
                        py: 4,
                        px: 2,
                        textAlign: "center",
                        bgcolor: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "rgba(255, 255, 255, 0.02)"
                                : "rgba(31, 78, 121, 0.03)",
                        borderTop: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "1px solid rgba(255, 255, 255, 0.06)"
                                : "1px solid rgba(0, 0, 0, 0.04)",
                        borderBottom: (theme: any) =>
                            theme.palette.mode === "dark"
                                ? "1px solid rgba(255, 255, 255, 0.06)"
                                : "1px solid rgba(0, 0, 0, 0.04)",
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.1rem", sm: "1.3rem" } }}
                    >
                        ¿Tienes en mente un proyecto o necesitas escalar tu arquitectura?
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ color: "text.secondary", mb: 2.5, maxWidth: 500, mx: "auto" }}
                    >
                        Trabajemos juntos para llevar tu plataforma digital al siguiente nivel con
                        tecnologías modernas y código mantenible.
                    </Typography>
                    <Button link="/contact" variant="contained" size="large">
                        Cotizar o Iniciar Proyecto
                    </Button>
                </Box>
            </S.ProjectsStyled>
        </ThemeRegistry>
    );
};
