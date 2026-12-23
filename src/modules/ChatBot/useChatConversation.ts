import { useCallback, useRef, useState } from "react";
import { FIREBASE_SETTINGS } from "@data/firebase";
import { CHAT_NODES, buildAnswerOptions } from "./chatbotData";
import type { ChatOption, MessageItem } from "./types";

export const AI_ENABLED = FIREBASE_SETTINGS !== null;
/** Questions per conversation, so a single visitor cannot use up the free quota. */
const MAX_QUESTIONS = 20;
const MENU_REPLY_DELAY_MS = 220;

const AI_ERROR_MESSAGE = "Ahora no puedo responder consultas escritas. Escribile a Mauro por WhatsApp y te responde él.";
const LIMIT_MESSAGE = "Llegamos al límite de consultas de este chat. Para seguir, escribile a Mauro por WhatsApp.";

let lastMessageId = 0;

const createMessage = (sender: MessageItem["sender"], text: string, isNotice = false): MessageItem => ({
    id: `${sender}-${++lastMessageId}`,
    sender,
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isNotice,
});

type ConversationOptions = {
    /** Start with the greeting and its menu of buttons. */
    withMenu: boolean;
};

export const useChatConversation = ({ withMenu }: ConversationOptions) => {
    const createInitialMessages = () => (withMenu ? [createMessage("bot", CHAT_NODES.welcome.message)] : []);

    const [messages, setMessages] = useState<MessageItem[]>(createInitialMessages);
    const [options, setOptions] = useState<ChatOption[]>(withMenu ? CHAT_NODES.welcome.options : []);
    const [isTyping, setIsTyping] = useState(false);
    const questionCount = useRef(0);
    const pendingRequest = useRef<AbortController | null>(null);
    const pendingMenuReply = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const reset = () => {
        pendingRequest.current?.abort();
        pendingRequest.current = null;
        clearTimeout(pendingMenuReply.current);
        questionCount.current = 0;
        setIsTyping(false);
        setMessages(createInitialMessages());
        setOptions(withMenu ? CHAT_NODES.welcome.options : []);
    };

    const selectOption = useCallback((option: ChatOption) => {
        setMessages((prev) => [...prev, createMessage("user", option.label)]);

        const targetNode = option.targetNodeId ? CHAT_NODES[option.targetNodeId] : undefined;
        if (!targetNode) return;

        setIsTyping(true);
        pendingMenuReply.current = setTimeout(() => {
            setIsTyping(false);
            setMessages((prev) => [...prev, createMessage("bot", targetNode.message)]);
            setOptions(targetNode.options);
        }, MENU_REPLY_DELAY_MS);
    }, []);

    const ask = async (question: string) => {
        const conversation = [...messages, createMessage("user", question)];
        const reply = (text: string, isNotice = false) => {
            setMessages((prev) => [...prev, createMessage("bot", text, isNotice)]);
            setOptions(buildAnswerOptions(question));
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

    return { messages, options: isTyping ? [] : options, isTyping, selectOption, ask, reset };
};
