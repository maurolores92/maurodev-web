import type { FC } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import type { Theme } from "@mui/material/styles";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import type { MessageItem } from "./types";

interface ChatMessageItemProps {
    message: MessageItem;
}

const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lineIdx) => {
        if (!line.trim()) {
            return <Box key={lineIdx} sx={{ height: 8 }} />;
        }

        // Parse bold **text** and internal links [text](/path/)
        const parts = line.split(/(\*\*.*?\*\*|\[[^\]]+\]\(\/(?!\/)[^)\s]*\))/g);
        return (
            <Typography
                key={lineIdx}
                variant="body2"
                component="div"
                sx={{
                    fontSize: "0.86rem",
                    lineHeight: 1.55,
                    mb: 0.35,
                    wordBreak: "break-word",
                }}
            >
                {parts.map((part, partIdx) => {
                    if (part.startsWith("**") && part.endsWith("**")) {
                        return (
                            <strong key={partIdx} style={{ fontWeight: 700 }}>
                                {part.slice(2, -2)}
                            </strong>
                        );
                    }
                    const link = part.match(/^\[([^\]]+)\]\((\/(?!\/)[^)\s]*)\)$/);
                    if (link) {
                        return (
                            <a key={partIdx} href={link[2]} style={{ color: "inherit", fontWeight: 600 }}>
                                {link[1]}
                            </a>
                        );
                    }
                    return part;
                })}
            </Typography>
        );
    });
};

export const ChatMessageItem: FC<ChatMessageItemProps> = ({ message }) => {
    const isBot = message.sender === "bot";

    return (
        <Stack
            direction="row"
            spacing={1.2}
            sx={{
                justifyContent: isBot ? "flex-start" : "flex-end",
                alignItems: "flex-start",
                width: "100%",
                mb: 1.5,
            }}
        >
            {isBot && (
                <Avatar
                    sx={{
                        width: 32,
                        height: 32,
                        bgcolor: (theme: Theme) => (theme.palette.mode === "dark" ? "#1E293B" : "#E2E8F0"),
                        color: (theme: Theme) => (theme.palette.mode === "dark" ? "#60A5FA" : "#1F4E79"),
                        border: "1px solid",
                        borderColor: (theme: Theme) =>
                            theme.palette.mode === "dark" ? "rgba(96, 165, 250, 0.3)" : "rgba(31, 78, 121, 0.2)",
                    }}
                >
                    <SmartToyRoundedIcon sx={{ fontSize: 18 }} />
                </Avatar>
            )}

            <Box
                sx={{
                    maxWidth: "84%",
                    p: 1.75,
                    borderRadius: 2.5,
                    borderTopLeftRadius: isBot ? 1 : 2.5,
                    borderTopRightRadius: !isBot ? 1 : 2.5,
                    backgroundColor: (theme: Theme) => {
                        if (!isBot) {
                            return theme.palette.mode === "dark" ? "#2563EB" : "#1F4E79";
                        }
                        return theme.palette.mode === "dark" ? "rgba(30, 41, 59, 0.85)" : "#F1F5F9";
                    },
                    color: (theme: Theme) => {
                        if (!isBot) return "#FFFFFF";
                        return theme.palette.mode === "dark" ? "#F8FAFC" : "#0F172A";
                    },
                    border: (theme: Theme) => {
                        if (!isBot) return "none";
                        return theme.palette.mode === "dark"
                            ? "1px solid rgba(255, 255, 255, 0.08)"
                            : "1px solid rgba(0, 0, 0, 0.06)";
                    },
                    boxShadow: (theme: Theme) =>
                        theme.palette.mode === "dark"
                            ? "0 4px 14px rgba(0, 0, 0, 0.25)"
                            : "0 2px 8px rgba(0, 0, 0, 0.05)",
                }}
            >
                {renderFormattedText(message.text)}

                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        fontSize: "0.68rem",
                        textAlign: isBot ? "left" : "right",
                        mt: 0.5,
                        opacity: 0.65,
                    }}
                >
                    {message.timestamp}
                </Typography>
            </Box>
        </Stack>
    );
};
