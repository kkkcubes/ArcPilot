package com.arcpilot.arcpilot_backend.dto.groq;

public class Choice {

    private ChatMessage message;

    public Choice() {
    }

    public ChatMessage getMessage() {
        return message;
    }

    public void setMessage(ChatMessage message) {
        this.message = message;
    }
}