import { type FC } from "react";
import * as S from "./styled";
import { FadeIn } from "@utils/animations/FadeIn";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import { AssistantPanel } from "@modules/ChatBot";
import { ContactForm } from "./ContactForm";
import { ContactChannels } from "./ContactChannels";

type ContactProps = {
    headingLevel?: "h1" | "h2";
};

export const Contact: FC<ContactProps> = ({ headingLevel = "h2" }) => (
    <ThemeRegistry>
        <S.ContactStyled id="contacto" aria-labelledby="contact-title">
            <S.ContainerStyled>
                <FadeIn>
                    <S.ContactTitle as={headingLevel} id="contact-title">
                        Hablemos de tu proyecto
                    </S.ContactTitle>
                </FadeIn>

                <Box sx={{ maxWidth: 720, mx: "auto", width: "100%", mb: 4 }}>
                    <FadeIn delay={0.05}>
                        <AssistantPanel />
                    </FadeIn>
                </Box>

                <Box sx={{ maxWidth: 720, mx: "auto", width: "100%", mb: 6 }}>
                    <FadeIn delay={0.1}>
                        <Card
                            sx={{
                                p: { xs: 2.5, sm: 4 },
                                borderRadius: "16px",
                                background: (theme: Theme) =>
                                    alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.85 : 0.95),
                                backdropFilter: "blur(20px)",
                            }}
                        >
                            <CardContent sx={{ p: "0 !important" }}>
                                <Typography
                                    component="p"
                                    variant="h5"
                                    sx={{ fontWeight: 800, mb: 1, fontSize: { xs: "1.3rem", sm: "1.6rem" } }}
                                >
                                    ¿Tienes un proyecto en mente?{" "}
                                    <Box component="span" sx={{ color: "primary.main" }}>
                                        Hablemos de soluciones.
                                    </Box>
                                </Typography>
                                <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
                                    Cuéntame sobre tu idea, plataforma o requerimiento técnico. Te
                                    respondo personalmente en menos de 24 horas hábiles.
                                </Typography>

                                <ContactForm />
                            </CardContent>
                        </Card>
                    </FadeIn>
                </Box>

                <ContactChannels />
            </S.ContainerStyled>
        </S.ContactStyled>
    </ThemeRegistry>
);
