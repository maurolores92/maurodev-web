import { type FC, useEffect, useId, useRef } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import { ChatMessageItem } from "./ChatMessageItem";
import { ChatInput } from "./ChatInput";
import { ChatOptions } from "./ChatOptions";
import { ChatWindowHeader } from "./ChatWindowHeader";
import type { MessageItem, ChatOption } from "./types";

interface ChatWindowProps {
    messages: MessageItem[];
    currentOptions: ChatOption[];
    isTyping: boolean;
    onClose: () => void;
    onReset: () => void;
    onSelectOption: (option: ChatOption) => void;
    /** Missing when the AI is not configured: the chat then works only with buttons. */
    onAsk?: (question: string) => void;
}

export const ChatWindow: FC<ChatWindowProps> = ({
    messages,
    currentOptions,
    isTyping,
    onClose,
    onReset,
    onSelectOption,
    onAsk,
}) => {
    const titleId = useId();
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        messagesEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    }, [messages, currentOptions, isTyping]);

    // Close with Escape, like any other dialog.
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <Paper
            role="dialog"
            aria-labelledby={titleId}
            elevation={16}
            sx={{
                width: { xs: "calc(100vw - 32px)", sm: 390 },
                maxWidth: 420,
                height: { xs: "min(560px, calc(100dvh - 120px))", sm: 580 },
                display: "flex",
                flexDirection: "column",
                borderRadius: 3.5,
                overflow: "hidden",
                border: (theme: Theme) => `1px solid ${alpha(theme.palette.text.primary, 0.1)}`,
                backgroundColor: (theme: Theme) => alpha(theme.palette.background.default, 0.97),
                backdropFilter: "blur(20px)",
                boxShadow: (theme: Theme) =>
                    theme.palette.mode === "dark"
                        ? `0 24px 56px ${alpha("#000", 0.6)}`
                        : `0 20px 48px ${alpha(theme.palette.primary.main, 0.22)}`,
            }}
        >
            <ChatWindowHeader titleId={titleId} onClose={onClose} onReset={onReset} />

            <Box
                role="log"
                aria-live="polite"
                aria-label="Conversación"
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    overscrollBehavior: "contain",
                    p: 2,
                    display: "flex",
                    flexDirection: "column",
                    scrollbarWidth: "thin",
                }}
            >
                {messages.map((message) => (
                    <ChatMessageItem key={message.id} message={message} />
                ))}

                {isTyping && (
                    <Typography variant="caption" sx={{ fontStyle: "italic", color: "text.secondary", ml: 5, mb: 1 }}>
                        Escribiendo...
                    </Typography>
                )}

                <ChatOptions options={currentOptions} onSelectOption={onSelectOption} />

                <div ref={messagesEndRef} />
            </Box>

            <Box
                sx={{
                    py: 1,
                    px: 2,
                    borderTop: (theme: Theme) => `1px solid ${theme.palette.divider}`,
                    textAlign: "center",
                    backgroundColor: (theme: Theme) => alpha(theme.palette.background.paper, 0.4),
                }}
            >
                {onAsk && <ChatInput disabled={isTyping} onSend={onAsk} />}
                <Typography
                    variant="caption"
                    sx={{ display: "block", mt: onAsk ? 0.75 : 0, fontSize: "0.68rem", lineHeight: 1.4, color: "text.secondary" }}
                >
                    {onAsk
                        ? "Responde una IA de Google y puede equivocarse. No escribas datos personales."
                        : "MauroDev • Soluciones de Software, Automatizaciones & IA"}
                </Typography>
            </Box>
        </Paper>
    );
};
