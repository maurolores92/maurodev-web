import { z } from "zod";

export const contactSchema = z.object({
    name: z.string().trim().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
    email: z.string().trim().pipe(z.email({ message: "Por favor, ingresa un correo electrónico válido." })),
    message: z
        .string()
        .trim()
        .min(10, { message: "El mensaje debe tener al menos 10 caracteres." })
        .max(2000, { message: "El mensaje no puede superar los 2000 caracteres." }),
    /** Honeypot: hidden from people, bots tend to fill it. */
    website: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const CONTACT_FORM_DEFAULTS: ContactFormData = {
    name: "",
    email: "",
    message: "",
    website: "",
};
