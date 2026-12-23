import type { FC, ReactNode } from "react";
import { Controller, type Control } from "react-hook-form";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import type { ContactFormData } from "./contactSchema";

type ContactTextFieldProps = {
    name: "name" | "email" | "message";
    control: Control<ContactFormData>;
    label: string;
    placeholder: string;
    icon: ReactNode;
    type?: "text" | "email";
    autoComplete?: string;
    multiline?: boolean;
};

export const ContactTextField: FC<ContactTextFieldProps> = ({
    name,
    control,
    label,
    placeholder,
    icon,
    type = "text",
    autoComplete,
    multiline = false,
}) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <TextField
                {...field}
                fullWidth
                required
                type={type}
                label={label}
                placeholder={placeholder}
                autoComplete={autoComplete}
                multiline={multiline}
                minRows={multiline ? 4 : undefined}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment
                                position="start"
                                sx={multiline ? { alignSelf: "flex-start", mt: 1.5 } : undefined}
                            >
                                {icon}
                            </InputAdornment>
                        ),
                    },
                }}
            />
        )}
    />
);
