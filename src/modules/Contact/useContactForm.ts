import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { EMAILJS_CONFIG } from "@data/site";
import { CONTACT_FORM_DEFAULTS, contactSchema, type ContactFormData } from "./contactSchema";

const SEND_ERROR_MESSAGE =
    "Ocurrió un error al enviar el mensaje. Por favor, escríbeme por email o WhatsApp.";

const sendContactEmail = ({ name, email, message }: ContactFormData) =>
    axios.post(EMAILJS_CONFIG.endpoint, {
        service_id: EMAILJS_CONFIG.serviceId,
        template_id: EMAILJS_CONFIG.templateId,
        user_id: EMAILJS_CONFIG.publicKey,
        template_params: { name, email, message },
    });

export const useContactForm = () => {
    const [emailSent, setEmailSent] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        mode: "onTouched",
        defaultValues: CONTACT_FORM_DEFAULTS,
    });

    const onSubmit = form.handleSubmit(async (values) => {
        setErrorMessage(null);

        // A filled honeypot means a bot: pretend it worked and send nothing.
        if (values.website) {
            setEmailSent(true);
            return;
        }

        try {
            await sendContactEmail(values);
            setEmailSent(true);
            form.reset(CONTACT_FORM_DEFAULTS);
        } catch {
            setErrorMessage(SEND_ERROR_MESSAGE);
        }
    });

    const resetForm = () => {
        setEmailSent(false);
        setErrorMessage(null);
    };

    return {
        form,
        isSubmitting: form.formState.isSubmitting,
        emailSent,
        errorMessage,
        onSubmit,
        resetForm,
    };
};
