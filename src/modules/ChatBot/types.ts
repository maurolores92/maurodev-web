export interface ChatOption {
    label: string;
    targetNodeId?: string;
    url?: string;
    isExternal?: boolean;
    variant?: 'primary' | 'secondary' | 'outlined';
    iconType?: 'whatsapp' | 'email' | 'web' | 'refresh' | 'arrow' | 'service';
}

export interface ChatNode {
    id: string;
    title?: string;
    badge?: string;
    message: string;
    options: ChatOption[];
}

export interface MessageItem {
    id: string;
    sender: 'bot' | 'user';
    text: string;
    timestamp: string;
    /** Interface notice (e.g. an error): shown to the visitor, not sent to the AI. */
    isNotice?: boolean;
    options?: ChatOption[];
}
