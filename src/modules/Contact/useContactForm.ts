import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

const contactSchema = z.object({
    name: z.string().min(2, {
        message: "El nombre debe tener al menos 2 caracteres.",
    }),
    email: z.string().email({
        message: "Por favor, ingrese un correo electrónico válido.",
    }),
    message: z.string().min(10, {
        message: "El mensaje debe tener al menos 10 caracteres.",
    }),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const useContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    const onSubmit = form.handleSubmit(async (values) => {
        setIsSubmitting(true);
        setErrorMessage(null);
        try {
            const response = await axios.post(
                "https://api.emailjs.com/api/v1.0/email/send",
                {
                    service_id: "service_wellod8",
                    template_id: "template_dizuau5",
                    user_id: "sy06gLXSaERt67846",
                    template_params: {
                        name: values.name,
                        email: values.email,
                        message: values.message,
                    },
                }
            );

            if (response.status === 200) {
                setEmailSent(true);
                form.reset();
            } else {
                setErrorMessage(
                    "No se pudo enviar el mensaje. Por favor intenta nuevamente."
                );
            }
        } catch (error) {
            setErrorMessage(
                "Ocurrió un error al procesar el envío. Por favor intenta por email directo o WhatsApp."
            );
        } finally {
            setIsSubmitting(false);
        }
    });

    return {
        form,
        isSubmitting,
        emailSent,
        errorMessage,
        onSubmit,
        setEmailSent,
    };
};
