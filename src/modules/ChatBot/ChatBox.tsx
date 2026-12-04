import { useState, useCallback } from "react";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import { ThemeRegistry } from "@components/ThemeRegistry";
import { ChatTrigger } from "./ChatTrigger";
import { ChatWindow } from "./ChatWindow";
import { CHAT_NODES } from "./chatbotData";
import type { MessageItem, ChatOption } from "./types";

const getFormattedTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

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

    const handleToggle = useCallback(() => {
        setIsOpen((prev) => {
            if (prev) setHasBeenClosed(true);
            return !prev;
        });
    }, []);

    const handleReset = useCallback(() => {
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
                                currentOptions={currentNode.options}
                                isTyping={isTyping}
                                onClose={handleToggle}
                                onReset={handleReset}
                                onSelectOption={handleSelectOption}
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
