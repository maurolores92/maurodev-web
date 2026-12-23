import { type FC, type ReactNode, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";
import { ChatMessageItem } from "./ChatMessageItem";
import type { MessageItem } from "./types";

type ChatLogProps = {
    messages: MessageItem[];
    isTyping: boolean;
    /** Buttons under the last message. */
    children?: ReactNode;
    sx?: SxProps<Theme>;
};

export const ChatLog: FC<ChatLogProps> = ({ messages, isTyping, children, sx }) => {
    const logRef = useRef<HTMLDivElement | null>(null);

    // Scrolls only the conversation, never the page around it.
    useEffect(() => {
        const log = logRef.current;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        log?.scrollTo({ top: log.scrollHeight, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }, [messages, isTyping]);

    return (
        <Box
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Conversación"
            sx={[
                {
                    overflowY: "auto",
                    overscrollBehavior: "contain",
                    display: "flex",
                    flexDirection: "column",
                    scrollbarWidth: "thin",
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {messages.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
            ))}

            {isTyping && (
                <Typography variant="caption" sx={{ fontStyle: "italic", color: "text.secondary", ml: 5, mb: 1 }}>
                    Escribiendo...
                </Typography>
            )}

            {children}
        </Box>
    );
};
