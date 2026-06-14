export type Sender = "user" | "assistant"

export interface SourceItem {
    id: string;
    title: string;
    snippet?: string;
}

export interface ChatMessage {
    id: string;
    sender: Sender;
    text: string;
    source?: SourceItem[];
    createdAt: string;
}

export interface AskRequest {
    question: string;
}

export interface AskResponse {
    answer: string;
    sources: SourceItem[];
}