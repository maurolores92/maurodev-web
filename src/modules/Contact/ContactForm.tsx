import type { FC } from "react";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AlternateEmailRoundedIcon from "@mui/icons-material/AlternateEmailRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { Button } from "@components/Button";
import { ContactTextField } from "./ContactTextField";
import { useContactForm } from "./useContactForm";

const iconSx = { opacity: 0.7 };

export const ContactForm: FC = () => {
    const { form, isSubmitting, emailSent, errorMessage, onSubmit, resetForm } = useContactForm();

    if (emailSent) {
        return (
            <Box sx={{ textAlign: "center", py: 4 }} role="status">
                <Alert severity="success" sx={{ mb: 3 }}>
                    ¡Mensaje enviado con éxito! Te respondo en menos de 24 horas hábiles.
                </Alert>
                <Button onClick={resetForm} variant="outlined" size="small">
                    Enviar otro mensaje
                </Button>
            </Box>
        );
    }

    return (
        <Box
            component="form"
            onSubmit={onSubmit}
            noValidate
            aria-label="Formulario de contacto"
            sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
        >
            {errorMessage && (
                <Alert severity="error" role="alert">
                    {errorMessage}
                </Alert>
            )}

            <ContactTextField
                name="name"
                control={form.control}
                label="Nombre o Empresa"
                placeholder="Tu nombre o el de tu organización"
                autoComplete="name"
                icon={<PersonOutlineRoundedIcon sx={iconSx} />}
            />
            <ContactTextField
                name="email"
                control={form.control}
                type="email"
                label="Correo Electrónico"
                placeholder="nombre@empresa.com"
                autoComplete="email"
                icon={<AlternateEmailRoundedIcon sx={iconSx} />}
            />
            <ContactTextField
                name="message"
                control={form.control}
                multiline
                label="Mensaje o Requerimiento"
                placeholder="Describe tu proyecto, plazos estimados o tecnologías de interés..."
                icon={<ChatBubbleOutlineRoundedIcon sx={iconSx} />}
            />

            {/* Honeypot: visually hidden and skipped by keyboard and screen readers. */}
            <Box aria-hidden="true" className="visually-hidden">
                <label htmlFor="contact-website">Sitio web</label>
                <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...form.register("website")}
                />
            </Box>

            <Box sx={{ mt: 1 }}>
                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    startIcon={
                        isSubmitting ? <CircularProgress size={20} color="inherit" /> : <SendRoundedIcon />
                    }
                    fullWidth
                >
                    {isSubmitting ? "Enviando mensaje..." : "Enviar Mensaje"}
                </Button>
            </Box>
        </Box>
    );
};
