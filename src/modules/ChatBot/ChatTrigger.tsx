import type { FC } from "react";
import ButtonBase from "@mui/material/ButtonBase";
import Tooltip from "@mui/material/Tooltip";
import { keyframes } from "@emotion/react";
import { BotFace } from "./BotFace";

const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

interface ChatTriggerProps {
    onClick: () => void;
    /** Return keyboard focus here after the chat window closes. */
    autoFocus?: boolean;
}

export const ChatTrigger: FC<ChatTriggerProps> = ({ onClick, autoFocus = false }) => (
    <Tooltip title="Preguntale a la IA de MauroDev" placement="left" arrow>
        <ButtonBase
            aria-label="Abrir asistente interactivo"
            aria-haspopup="dialog"
            autoFocus={autoFocus}
            onClick={onClick}
            sx={{
                p: 0.5,
                borderRadius: "24px",
                filter: "drop-shadow(0 8px 18px rgba(29, 78, 216, 0.45))",
                transition: "scale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": { scale: "1.1" },
                "&:active": { scale: "0.88" },
                "&.Mui-focusVisible": { outline: "3px solid #60A5FA", outlineOffset: 2 },
                "@media (prefers-reduced-motion: no-preference)": {
                    animation: `${floatAnimation} 4s ease-in-out infinite`,
                },
            }}
        >
            <BotFace size={68} animated />
        </ButtonBase>
    </Tooltip>
);
