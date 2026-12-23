import { useState, useCallback, useRef } from "react";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { ChatTrigger } from "./ChatTrigger";
import { ChatWindow } from "./ChatWindow";
import { CHAT_NODES, buildAnswerOptions } from "./chatbotData";
import { FIREBASE_SETTINGS } from "@data/firebase";
import type { MessageItem, ChatOption } from "./types";

const getFormattedTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const AI_ENABLED = FIREBASE_SETTINGS !== null;
/** Questions per conversation, so a single visitor cannot use up the free quota. */
const MAX_QUESTIONS = 20;

const AI_ERROR_MESSAGE =
    "Ahora no puedo responder consultas escritas. Podés seguir con los botones o escribirle a Mauro por WhatsApp.";
const LIMIT_MESSAGE = "Llegamos al límite de consultas de este chat. Para seguir, escribile a Mauro por WhatsApp.";

const createInitialBotMessage = (): MessageItem => ({
    id: "welcome-init",
    sender: "bot",
    text: CHAT_NODES.welcome.message,
    timestamp: getFormattedTime(),
});

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasBeenClosed, setHasBeenClosed] = useState(false);
    const [currentNodeId, setCurrentNodeId] = useState<string>("welcome");
    const [isTyping, setIsTyping] = useState<boolean>(false);
    const [messages, setMessages] = useState<MessageItem[]>([createInitialBotMessage()]);
    /** Options under an AI answer; null while the visitor follows the buttons. */
    const [answerOptions, setAnswerOptions] = useState<ChatOption[] | null>(null);
    const questionCount = useRef(0);
    const pendingRequest = useRef<AbortController | null>(null);

    const handleToggle = useCallback(() => {
        setIsOpen((prev) => {
            if (prev) setHasBeenClosed(true);
            return !prev;
        });
    }, []);

    const handleReset = useCallback(() => {
        pendingRequest.current?.abort();
        pendingRequest.current = null;
        questionCount.current = 0;
        setAnswerOptions(null);
        setCurrentNodeId("welcome");
        setIsTyping(false);
        setMessages([
            {
                id: `welcome-${Date.now()}`,
                sender: "bot",
                text: CHAT_NODES.welcome.message,
                timestamp: getFormattedTime(),
            },
        ]);
    }, []);

    const handleSelectOption = useCallback(
        (option: ChatOption) => {
            const userMsg: MessageItem = {
                id: `user-${Date.now()}`,
                sender: "user",
                text: option.label,
                timestamp: getFormattedTime(),
            };

            setMessages((prev) => [...prev, userMsg]);

            if (option.targetNodeId && CHAT_NODES[option.targetNodeId]) {
                const targetNode = CHAT_NODES[option.targetNodeId];
                setIsTyping(true);

                setTimeout(() => {
                    setCurrentNodeId(targetNode.id);
                    setAnswerOptions(null);
                    setIsTyping(false);
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: `bot-${targetNode.id}-${Date.now()}`,
                            sender: "bot",
                            text: targetNode.message,
                            timestamp: getFormattedTime(),
                        },
                    ]);
                }, 220);
            }
        },
        []
    );

    const handleAsk = async (question: string) => {
        const conversation: MessageItem[] = [
            ...messages,
            { id: `user-${Date.now()}`, sender: "user", text: question, timestamp: getFormattedTime() },
        ];
        const reply = (text: string, isNotice = false) => {
            setMessages((prev) => [
                ...prev,
                { id: `bot-ai-${Date.now()}`, sender: "bot", text, timestamp: getFormattedTime(), isNotice },
            ]);
            setAnswerOptions(buildAnswerOptions(question));
        };

        setMessages(conversation);
        if (questionCount.current >= MAX_QUESTIONS) {
            reply(LIMIT_MESSAGE, true);
            return;
        }
        questionCount.current += 1;

        const request = new AbortController();
        pendingRequest.current = request;
        setIsTyping(true);
        try {
            // Firebase is downloaded only when somebody asks something.
            const { askAssistant } = await import("./ai/assistant");
            const answer = await askAssistant(conversation, request.signal);
            if (!request.signal.aborted) reply(answer);
        } catch (error) {
            if (request.signal.aborted) return;
            console.error("Chat assistant:", error);
            reply(AI_ERROR_MESSAGE, true);
        } finally {
            if (pendingRequest.current === request) {
                pendingRequest.current = null;
                setIsTyping(false);
            }
        }
    };

    const currentNode = CHAT_NODES[currentNodeId] || CHAT_NODES.welcome;

    return (
        <ThemeRegistry>
            <Box
                sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                }}
            >
                {isOpen ? (
                    <Fade in={isOpen} timeout={250}>
                        <Box>
                            <ChatWindow
                                messages={messages}
                                currentOptions={isTyping ? [] : (answerOptions ?? currentNode.options)}
                                isTyping={isTyping}
                                onClose={handleToggle}
                                onReset={handleReset}
                                onSelectOption={handleSelectOption}
                                onAsk={AI_ENABLED ? handleAsk : undefined}
                            />
                        </Box>
                    </Fade>
                ) : (
                    <ChatTrigger onClick={handleToggle} autoFocus={hasBeenClosed} />
                )}
            </Box>
        </ThemeRegistry>
    );
};

export default Chatbot;
