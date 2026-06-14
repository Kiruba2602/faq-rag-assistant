import type { AskRequest, AskResponse } from "../types/chat";

const API_BASE_URL = "http://127.0.0.1:8000";

export async function askQuestion(payload: AskRequest): Promise<AskResponse> {
    const response = await fetch(`${API_BASE_URL}/ask`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if(!response.ok) {
        throw new Error("Failed to fetch answer from backend");
    }

    return response.json();
}