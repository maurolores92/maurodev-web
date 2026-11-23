import { type FC, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import type { Theme } from "@mui/material/styles";
import { ChatMessageItem } from "./ChatMessageItem";
import { ChatOptions } from "./ChatOptions";
import type { MessageItem, ChatOption } from "./types";

interface ChatWindowProps {
    messages: MessageItem[];
    currentOptions: ChatOption[];
    isTyping: boolean;
    onClose: () => void;
    onReset: () => void;
    onSelectOption: (option: ChatOption) => void;
}

export const ChatWindow: FC<ChatWindowProps> = ({
    messages,
    currentOptions,
    isTyping,
    onClose,
    onReset,
    onSelectOption,
}) => {
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, currentOptions, isTyping]);

    return (
        <Paper
            elevation={16}
            sx={{
                width: { xs: "calc(100vw - 32px)", sm: 390 },
                maxWidth: 420,
                height: { xs: "min(560px, calc(100vh - 120px))", sm: 580 },
                display: "flex",
                flexDirection: "column",
                borderRadius: 3.5,
                overflow: "hidden",
                border: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "1px solid rgba(255, 255, 255, 0.12)"
                        : "1px solid rgba(0, 0, 0, 0.08)",
                backgroundColor: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "rgba(10, 15, 29, 0.96)"
                        : "rgba(255, 255, 255, 0.98)",
                backdropFilter: "blur(20px)",
                boxShadow: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? "0 24px 56px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05)"
                        : "0 20px 48px rgba(31, 78, 121, 0.22)",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    px: 2,
                    py: 1.6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.08)"
                            : "1px solid rgba(0, 0, 0, 0.06)",
                    background: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.5) 100%)"
                            : "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)",
                }}
            >
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar
                        sx={{
                            width: 38,
                            height: 38,
                            bgcolor: (theme: Theme) =>
                                theme.palette.mode === "dark" ? "#2563EB" : "#1F4E79",
                            color: "#FFFFFF",
                            boxShadow: "0 2px 8px rgba(37, 99, 235, 0.4)",
                        }}
                    >
                        <SmartToyRoundedIcon sx={{ fontSize: 22 }} />
                    </Avatar>
                    <Box>
                        <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 700, fontSize: "0.92rem", lineHeight: 1.2 }}
                        >
                            MauroDev Assistant
                        </Typography>
                        <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mt: 0.3 }}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: "50%",
                                    bgcolor: "#22c55e",
                                }}
                            />
                            <Typography
                                variant="caption"
                                sx={{
                                    fontSize: "0.72rem",
                                    color: (theme: Theme) =>
                                        theme.palette.mode === "dark" ? "#94A3B8" : "#64748B",
                                    fontWeight: 500,
                                }}
                            >
                                En línea • Respuestas 0ms
                            </Typography>
                        </Stack>
                    </Box>
                </Stack>

                <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Reiniciar conversación">
                        <IconButton
                            size="small"
                            onClick={onReset}
                            sx={{
                                color: (theme: Theme) =>
                                    theme.palette.mode === "dark" ? "#94A3B8" : "#64748B",
                                "&:hover": {
                                    color: (theme: Theme) =>
                                        theme.palette.mode === "dark" ? "#FFFFFF" : "#0F172A",
                                },
                            }}
                        >
                            <RestartAltRoundedIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Cerrar chat">
                        <IconButton
                            size="small"
                            onClick={onClose}
                            sx={{
                                color: (theme: Theme) =>
                                    theme.palette.mode === "dark" ? "#94A3B8" : "#64748B",
                                "&:hover": {
                                    color: (theme: Theme) =>
                                        theme.palette.mode === "dark" ? "#FFFFFF" : "#0F172A",
                                },
                            }}
                        >
                            <CloseRoundedIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Stack>
            </Box>

            {/* Messages Body */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    p: 2,
                    display: "flex",
                    flexDirection: "column",
                    "&::-webkit-scrollbar": { width: 6 },
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: (theme: Theme) =>
                            theme.palette.mode === "dark"
                                ? "rgba(255, 255, 255, 0.15)"
                                : "rgba(0, 0, 0, 0.15)",
                        borderRadius: 3,
                    },
                }}
            >
                {messages.map((msg) => (
                    <ChatMessageItem key={msg.id} message={msg} />
                ))}

                {isTyping && (
                    <Typography
                        variant="caption"
                        sx={{
                            fontStyle: "italic",
                            color: "text.secondary",
                            ml: 5,
                            mb: 1,
                        }}
                    >
                        Escribiendo...
                    </Typography>
                )}

                <ChatOptions
                    options={currentOptions}
                    onSelectOption={onSelectOption}
                />

                <div ref={messagesEndRef} />
            </Box>

            {/* Footer */}
            <Box
                sx={{
                    py: 1,
                    px: 2,
                    borderTop: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.06)"
                            : "1px solid rgba(0, 0, 0, 0.05)",
                    textAlign: "center",
                    backgroundColor: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "rgba(15, 23, 42, 0.4)"
                            : "rgba(248, 250, 252, 0.8)",
                }}
            >
                <Typography
                    variant="caption"
                    sx={{
                        fontSize: "0.68rem",
                        color: (theme: Theme) =>
                            theme.palette.mode === "dark" ? "#64748B" : "#94A3B8",
                    }}
                >
                    MauroDev • Soluciones de Software, Automatizaciones & IA
                </Typography>
            </Box>
        </Paper>
    );
};
