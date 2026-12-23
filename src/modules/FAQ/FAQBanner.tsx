import type { Theme } from "@mui/material/styles";
import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import { ThemeRegistry } from "@components/ThemeRegistry";

export const FAQBanner: FC = () => {
    return (
        <ThemeRegistry>
            <Box
                sx={{
                    py: { xs: 6, md: 8 },
                    backgroundColor: (theme: Theme) =>
                        theme.palette.mode === "dark" ? "rgba(10, 15, 29, 0.6)" : "rgba(241, 245, 249, 0.5)",
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            p: { xs: 3.5, md: 5 },
                            borderRadius: 4,
                            background: (theme: Theme) =>
                                theme.palette.mode === "dark"
                                    ? "linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.85) 100%)"
                                    : "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
                            border: (theme: Theme) =>
                                theme.palette.mode === "dark"
                                    ? "1px solid rgba(59, 130, 246, 0.25)"
                                    : "1px solid rgba(31, 78, 121, 0.15)",
                            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.05)",
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: { xs: "flex-start", md: "center" },
                            justifyContent: "space-between",
                            gap: 3,
                        }}
                    >
                        <Box sx={{ maxWidth: 620 }}>
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{
                                    alignItems: "center",
                                    mb: 1,
                                }}
                            >
                                <HelpOutlineRoundedIcon sx={{ fontSize: 20, color: "primary.main" }} />
                                <Typography
                                    variant="overline"
                                    sx={{ color: "primary.main", fontWeight: 700, letterSpacing: 1.2 }}
                                >
                                    Transparencia & Confianza
                                </Typography>
                            </Stack>
                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 800, fontSize: { xs: "1.4rem", md: "1.8rem" }, mb: 1 }}
                            >
                                ¿Tienes dudas sobre tiempos, costos o propiedad del código?
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ color: "text.secondary", fontSize: "0.95rem", lineHeight: 1.6 }}
                            >
                                Respondo las preguntas habituales de mis clientes: cómo trabajo, integración con tus
                                sistemas actuales y soporte continuo.
                            </Typography>
                        </Box>

                        <Button
                            component="a"
                            href="/faq/"
                            variant="contained"
                            color="primary"
                            endIcon={<ArrowForwardRoundedIcon />}
                            sx={{
                                px: 3.5,
                                py: 1.3,
                                borderRadius: 2.5,
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                                boxShadow: "0 4px 16px rgba(31, 78, 121, 0.3)",
                            }}
                        >
                            Ver Preguntas Frecuentes
                        </Button>
                    </Box>
                </Container>
            </Box>
        </ThemeRegistry>
    );
};

export default FAQBanner;
