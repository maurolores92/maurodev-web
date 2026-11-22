import { type FC } from "react";
import * as S from "./styled";
import { Controller } from "react-hook-form";
import { useContactForm } from "./useContactForm";
import { Button } from "@components/Button";
import { FadeIn } from "@utils/animations/FadeIn";
import { ThemeRegistry } from "@components/ThemeRegistry";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

const AlertBox = Alert as any;

export const Contact: FC = () => {
    const { form, isSubmitting, emailSent, errorMessage, onSubmit, setEmailSent } =
        useContactForm();

    return (
        <ThemeRegistry>
            <S.ContactStyled>
                <S.ContainerStyled>
                    <FadeIn>
                        <S.ContactTitle>Contáctanos</S.ContactTitle>
                    </FadeIn>

                    <Box sx={{ maxWidth: 720, mx: "auto", width: "100%", mb: 6 }}>
                        <FadeIn delay={0.1}>
                            <Card
                                sx={{
                                    p: { xs: 2.5, sm: 4 },
                                    borderRadius: "16px",
                                    border: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "1px solid rgba(255, 255, 255, 0.08)"
                                            : "1px solid rgba(0, 0, 0, 0.06)",
                                    background: (theme: any) =>
                                        theme.palette.mode === "dark"
                                            ? "rgba(17, 24, 39, 0.85)"
                                            : "rgba(255, 255, 255, 0.95)",
                                    backdropFilter: "blur(20px)",
                                }}
                            >
                                <CardContent sx={{ p: "0 !important" }}>
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 800,
                                            mb: 1,
                                            fontSize: { xs: "1.3rem", sm: "1.6rem" },
                                        }}
                                    >
                                        ¿Tienes un proyecto en mente?{" "}
                                        <span style={{ color: "#4F81BD" }}>
                                            Hablemos de soluciones.
                                        </span>
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ color: "text.secondary", mb: 3 }}
                                    >
                                        Cuéntanos sobre tu idea, plataforma o requerimiento
                                        técnico. Te responderemos en menos de 24 horas.
                                    </Typography>

                                    {errorMessage && (
                                        <Box sx={{ mb: 3 }}>
                                            <AlertBox severity="error">
                                                {errorMessage}
                                            </AlertBox>
                                        </Box>
                                    )}

                                    {emailSent ? (
                                        <Box sx={{ textAlign: "center", py: 4 }}>
                                            <AlertBox severity="success" sx={{ mb: 3 }}>
                                                ¡Mensaje enviado con éxito! Nos pondremos en
                                                contacto contigo a la brevedad.
                                            </AlertBox>
                                            <Button
                                                onClick={() => setEmailSent(false)}
                                                variant="outlined"
                                                size="small"
                                            >
                                                Enviar otro mensaje
                                            </Button>
                                        </Box>
                                    ) : (
                                        <Box
                                            component="form"
                                            onSubmit={onSubmit}
                                            noValidate
                                            sx={{
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: 2.5,
                                            }}
                                        >
                                            <Controller
                                                name="name"
                                                control={form.control}
                                                render={({ field, fieldState }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        label="Nombre o Empresa"
                                                        placeholder="Tu nombre o el de tu organización"
                                                        error={Boolean(fieldState.error)}
                                                        helperText={fieldState.error?.message}
                                                        InputProps={
                                                            {
                                                                startAdornment: (
                                                                    <InputAdornment position="start">
                                                                        <PersonOutlineRoundedIcon
                                                                            sx={{ opacity: 0.7 }}
                                                                        />
                                                                    </InputAdornment>
                                                                ),
                                                            } as any
                                                        }
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="email"
                                                control={form.control}
                                                render={({ field, fieldState }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        type="email"
                                                        label="Correo Electrónico"
                                                        placeholder="nombre@empresa.com"
                                                        error={Boolean(fieldState.error)}
                                                        helperText={fieldState.error?.message}
                                                        InputProps={
                                                            {
                                                                startAdornment: (
                                                                    <InputAdornment position="start">
                                                                        <AlternateEmailRoundedIcon
                                                                            sx={{ opacity: 0.7 }}
                                                                        />
                                                                    </InputAdornment>
                                                                ),
                                                            } as any
                                                        }
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="message"
                                                control={form.control}
                                                render={({ field, fieldState }) => (
                                                    <TextField
                                                        {...field}
                                                        fullWidth
                                                        multiline
                                                        rows={4}
                                                        label="Mensaje o Requerimiento"
                                                        placeholder="Describe tu proyecto, plazos estimados o tecnologías de interés..."
                                                        error={Boolean(fieldState.error)}
                                                        helperText={fieldState.error?.message}
                                                        InputProps={
                                                            {
                                                                startAdornment: (
                                                                    <InputAdornment
                                                                        position="start"
                                                                        sx={{ alignSelf: "flex-start", mt: 1.5 }}
                                                                    >
                                                                        <ChatBubbleOutlineRoundedIcon
                                                                            sx={{ opacity: 0.7 }}
                                                                        />
                                                                    </InputAdornment>
                                                                ),
                                                            } as any
                                                        }
                                                    />
                                                )}
                                            />

                                            <Box sx={{ mt: 1 }}>
                                                <Button
                                                    type="submit"
                                                    asButton
                                                    variant="contained"
                                                    size="large"
                                                    disabled={isSubmitting}
                                                    startIcon={
                                                        isSubmitting ? (
                                                            <CircularProgress
                                                                size={20}
                                                                color="inherit"
                                                            />
                                                        ) : (
                                                            <SendRoundedIcon />
                                                        )
                                                    }
                                                    fullWidth
                                                >
                                                    {isSubmitting
                                                        ? "Enviando mensaje..."
                                                        : "Enviar Mensaje"}
                                                </Button>
                                            </Box>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </FadeIn>
                    </Box>

                    {/* Direct Contact Cards */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                            gap: 3,
                            maxWidth: 1000,
                            mx: "auto",
                        }}
                    >
                        <FadeIn delay={0.2}>
                            <Card
                                component="a"
                                href="tel:+541126882173"
                                sx={{
                                    textDecoration: "none",
                                    color: "inherit",
                                    p: 2.5,
                                    borderRadius: "12px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        transform: "translateY(-3px)",
                                        borderColor: "primary.main",
                                    },
                                }}
                            >
                                <PhoneRoundedIcon sx={{ fontSize: "2rem", color: "primary.main" }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                                        Llámanos / WhatsApp
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        +54 11 2688 2173
                                    </Typography>
                                </Box>
                            </Card>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <Card
                                component="a"
                                href="mailto:mauricioloresdev@gmail.com"
                                sx={{
                                    textDecoration: "none",
                                    color: "inherit",
                                    p: 2.5,
                                    borderRadius: "12px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        transform: "translateY(-3px)",
                                        borderColor: "primary.main",
                                    },
                                }}
                            >
                                <AlternateEmailRoundedIcon sx={{ fontSize: "2rem", color: "primary.main" }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                                        Correo Electrónico
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        mauricioloresdev@gmail.com
                                    </Typography>
                                </Box>
                            </Card>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <Card
                                sx={{
                                    p: 2.5,
                                    borderRadius: "12px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                }}
                            >
                                <LocationOnRoundedIcon sx={{ fontSize: "2rem", color: "primary.main" }} />
                                <Box>
                                    <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                                        Ubicación
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        Buenos Aires, Argentina
                                    </Typography>
                                </Box>
                            </Card>
                        </FadeIn>
                    </Box>
                </S.ContainerStyled>
            </S.ContactStyled>
        </ThemeRegistry>
    );
};
