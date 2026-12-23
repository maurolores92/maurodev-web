import type { FC } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import { BotFace } from "./BotFace";
import { AI_NOTICE } from "./chatbotData";
import { ChatInput } from "./ChatInput";
import { ChatLog } from "./ChatLog";
import { ChatOptions } from "./ChatOptions";
import { AI_ENABLED, useChatConversation } from "./useChatConversation";

const SUGGESTED_QUESTIONS = [
    "¿Cuánto tarda una página web?",
    "¿Podés conectar WhatsApp con mi sistema?",
    "¿Cómo se organizan los pagos?",
];

/** The assistant as a block of the page, for people who want to ask before writing. */
export const AssistantPanel: FC = () => {
    const { messages, options, isTyping, selectOption, ask, reset } = useChatConversation({ withMenu: false });
    const hasStarted = messages.length > 0;
    // Without the menu of buttons, only the links (WhatsApp) make sense here.
    const linkOptions = options.filter((option) => option.url);

    if (!AI_ENABLED) return null;

    return (
        <Card
            component="section"
            aria-labelledby="assistant-title"
            sx={{
                p: { xs: 2.5, sm: 4 },
                borderRadius: "16px",
                background: (theme: Theme) =>
                    alpha(theme.palette.background.paper, theme.palette.mode === "dark" ? 0.85 : 0.95),
            }}
        >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                <Box sx={{ flexShrink: 0 }}>
                    <BotFace size={64} animated />
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography
                        id="assistant-title"
                        component="h2"
                        sx={{ fontWeight: 800, fontSize: { xs: "1.2rem", sm: "1.5rem" }, lineHeight: 1.25 }}
                    >
                        Preguntale a la IA
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                        Servicios, tiempos, forma de trabajo o proyectos: te responde al momento.
                    </Typography>
                </Box>
                {hasStarted && (
                    <Tooltip title="Reiniciar conversación">
                        <IconButton onClick={reset} aria-label="Reiniciar conversación">
                            <RestartAltRoundedIcon />
                        </IconButton>
                    </Tooltip>
                )}
            </Box>

            {hasStarted ? (
                <ChatLog messages={messages} isTyping={isTyping} sx={{ maxHeight: 380, mb: 2, pr: 0.5 }}>
                    <ChatOptions options={linkOptions} onSelectOption={selectOption} />
                </ChatLog>
            ) : (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                    {SUGGESTED_QUESTIONS.map((question) => (
                        <Chip
                            key={question}
                            label={question}
                            variant="outlined"
                            onClick={() => ask(question)}
                            sx={{ height: "auto", py: 0.75, "& .MuiChip-label": { whiteSpace: "normal" } }}
                        />
                    ))}
                </Box>
            )}

            <ChatInput disabled={isTyping} onSend={ask} />
            <Typography variant="caption" sx={{ display: "block", mt: 1, color: "text.secondary" }}>
                {AI_NOTICE}
            </Typography>
        </Card>
    );
};
