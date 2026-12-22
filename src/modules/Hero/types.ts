export type CodeTone = "keyword" | "name" | "key" | "string" | "array" | "ok" | "punct";

export type CodeToken = { text: string; tone: CodeTone };

export type CodeLine = { tokens: CodeToken[]; indent?: boolean };
