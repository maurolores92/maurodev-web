import { type FC, type SubmitEvent, useState } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import { alpha, type Theme } from "@mui/material/styles";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

const MAX_QUESTION_LENGTH = 400;

type ChatInputProps = {
    disabled: boolean;
    onSend: (text: string) => void;
};

export const ChatInput: FC<ChatInputProps> = ({ disabled, onSend }) => {
    const [value, setValue] = useState("");
    const text = value.trim();

    const handleSubmit = (event: SubmitEvent) => {
        event.preventDefault();
        if (!text || disabled) return;
        onSend(text);
        setValue("");
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                pl: 1.75,
                pr: 0.5,
                py: 0.25,
                borderRadius: 2.5,
                border: (theme: Theme) => `1px solid ${alpha(theme.palette.text.primary, 0.18)}`,
                "&:focus-within": { borderColor: "primary.main" },
            }}
        >
            <InputBase
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Escribí tu consulta..."
                // 16px keeps iOS from zooming in on focus.
                sx={{ flex: 1, fontSize: { xs: "1rem", sm: "0.88rem" } }}
                slotProps={{
                    input: { "aria-label": "Tu consulta", maxLength: MAX_QUESTION_LENGTH, enterKeyHint: "send", autoComplete: "off" },
                }}
            />
            <IconButton type="submit" color="primary" disabled={!text || disabled} aria-label="Enviar consulta">
                <SendRoundedIcon fontSize="small" />
            </IconButton>
        </Box>
    );
};
