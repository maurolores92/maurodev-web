import { getAI, getGenerativeModel, GoogleAIBackend, ThinkingLevel, type Content, type GenerativeModel } from "firebase/ai";
import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { FIREBASE_SETTINGS } from "@data/firebase";
import type { MessageItem } from "../types";
import { buildSystemInstruction } from "./knowledge";

const MODEL_NAME = "gemini-3.5-flash-lite";
const REQUEST_TIMEOUT_MS = 20_000;
/** Older messages are dropped to keep each request small. */
const MAX_HISTORY_MESSAGES = 12;

let model: GenerativeModel | null = null;

const getModel = (): GenerativeModel => {
    if (model) return model;
    if (!FIREBASE_SETTINGS) throw new Error("Firebase is not configured");

    if (import.meta.env.DEV) {
        // Prints a debug token in the console; register it in App Check to test locally.
        Object.assign(globalThis, { FIREBASE_APPCHECK_DEBUG_TOKEN: true });
    }

    const app = initializeApp(FIREBASE_SETTINGS.options);
    initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(FIREBASE_SETTINGS.recaptchaSiteKey),
        isTokenAutoRefreshEnabled: true,
    });

    model = getGenerativeModel(
        getAI(app, { backend: new GoogleAIBackend() }),
        {
            model: MODEL_NAME,
            systemInstruction: buildSystemInstruction(),
            generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 800,
                thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            },
        },
        { timeout: REQUEST_TIMEOUT_MS }
    );
    return model;
};

const toContents = (messages: MessageItem[]): Content[] => {
    const recent = messages.filter((message) => !message.isNotice).slice(-MAX_HISTORY_MESSAGES);
    // Gemini expects the conversation to start with the visitor.
    const firstUser = recent.findIndex((message) => message.sender === "user");

    return recent.slice(firstUser).map((message) => ({
        role: message.sender === "user" ? "user" : "model",
        parts: [{ type: "text", text: message.text }],
    }));
};

/** Answers the last message of the conversation. Throws if there is no usable answer. */
export const askAssistant = async (messages: MessageItem[], signal: AbortSignal): Promise<string> => {
    const { response } = await getModel().generateContent({ contents: toContents(messages) }, { signal });
    const text = response.text().trim();
    if (!text) throw new Error("Empty answer");
    return text;
};
