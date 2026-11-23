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
    options?: ChatOption[];
}
