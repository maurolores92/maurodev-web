---
name: react-hook-form
description: >-
  Estándares para formularios con react-hook-form + zod + MUI en el portfolio MauroDev
  (formulario de contacto, estimador de proyectos, chatbot). Usar al crear, modificar o revisar cualquier formulario.
---

# React Hook Form + Zod + MUI

## 1. Estructura
- Lógica del formulario en un hook propio del módulo (`use<Feature>Form.ts`), como `src/modules/Contact/useContactForm.ts`. El componente solo renderiza.
- Schema `zod` definido **fuera** del componente/hook; tipo inferido con `z.infer<typeof schema>`.
- `useForm<FormData>({ resolver: zodResolver(schema), defaultValues: {...} })` con todos los `defaultValues` definidos.

## 2. Validación
- Usar `zod` (no Yup). Mensajes de error en **español**, claros y amables:
  `z.string().email({ message: "Por favor, ingrese un correo electrónico válido." })`.
- Validar al interactuar (`mode: "onTouched"` o `"onBlur"`) para no mostrar errores antes de que el usuario escriba.

## 3. Componentes MUI
- Cada input MUI (`TextField`, `Select`, `Checkbox`, ...) envuelto en `<Controller>`; nada de inputs nativos.
- Errores con `error={!!errors.field}` y `helperText={errors.field?.message}`.
- Usar `type`, `autoComplete` (`name`, `email`, `tel`) e `inputMode` correctos para autofill y teclado mobile.

## 4. Envío
- `form.handleSubmit(async (values) => ...)` en el `onSubmit` del `<Box component="form" noValidate>`.
- Estados explícitos: `isSubmitting` (deshabilita el botón y muestra `CircularProgress`), éxito (mensaje + `form.reset()`) y error (`Alert` con alternativa de contacto: email o WhatsApp).
- Llamadas externas (EmailJS vía `axios`) solo dentro del hook. IDs de servicio/plantilla centralizados en una constante, no repetidos.
- Nunca dejar `catch` vacío: mostrar un mensaje al usuario.

## Ejemplo

```ts
// useNewsletterForm.ts
const newsletterSchema = z.object({
    email: z.string().email({ message: "Ingresá un correo electrónico válido." }),
});
export type NewsletterFormData = z.infer<typeof newsletterSchema>;

export const useNewsletterForm = () => {
    const form = useForm<NewsletterFormData>({
        resolver: zodResolver(newsletterSchema),
        mode: "onTouched",
        defaultValues: { email: "" },
    });
    const onSubmit = form.handleSubmit(async (values) => { /* envío */ });
    return { form, onSubmit };
};
```

```tsx
<Controller
    name="email"
    control={form.control}
    render={({ field, fieldState }) => (
        <TextField
            {...field}
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            fullWidth
        />
    )}
/>
```
