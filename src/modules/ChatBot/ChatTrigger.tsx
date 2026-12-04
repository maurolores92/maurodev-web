import type { FC } from "react";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import Tooltip from "@mui/material/Tooltip";
import type { Theme } from "@mui/material/styles";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import { keyframes } from "@emotion/react";

const pulseAnimation = keyframes`
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
  }
`;

const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
`;

interface ChatTriggerProps {
    onClick: () => void;
    /** Return keyboard focus here after the chat window closes. */
    autoFocus?: boolean;
}

export const ChatTrigger: FC<ChatTriggerProps> = ({ onClick, autoFocus = false }) => {
    return (
        <Tooltip title="Asistente Virtual MauroDev • En línea" placement="left" arrow>
            <Box
                sx={{
                    position: "relative",
                    display: "inline-flex",
                    animation: `${floatAnimation} 4s ease-in-out infinite`,
                }}
            >
                {/* Online Badge Indicator */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 2,
                        right: 2,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        backgroundColor: "#22c55e",
                        border: "2.5px solid #0A0F1D",
                        zIndex: 2,
                        animation: `${pulseAnimation} 2s infinite`,
                    }}
                />

                <Fab
                    color="primary"
                    aria-label="Abrir asistente interactivo"
                    aria-haspopup="dialog"
                    autoFocus={autoFocus}
                    onClick={onClick}
                    sx={{
                        width: 58,
                        height: 58,
                        boxShadow: "0 8px 28px rgba(31, 78, 121, 0.45)",
                        background: (theme: Theme) =>
                            theme.palette.mode === "dark"
                                ? "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)"
                                : "linear-gradient(135deg, #1F4E79 0%, #0F2D4A 100%)",
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                            transform: "scale(1.08) rotate(4deg)",
                            boxShadow: "0 12px 32px rgba(59, 130, 246, 0.55)",
                        },
                    }}
                >
                    <SmartToyRoundedIcon sx={{ fontSize: 30, color: "#FFFFFF" }} />
                </Fab>
            </Box>
        </Tooltip>
    );
};
