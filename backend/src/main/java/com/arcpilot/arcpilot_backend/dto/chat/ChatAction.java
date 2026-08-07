package com.arcpilot.arcpilot_backend.dto.chat;

public class ChatAction {

    private ChatIntent intent;

    private String bill;

    public ChatAction() {
    }

    public ChatAction(ChatIntent intent, String bill) {
        this.intent = intent;
        this.bill = bill;
    }

    public ChatIntent getIntent() {
        return intent;
    }

    public void setIntent(ChatIntent intent) {
        this.intent = intent;
    }

    // Added for JSON parsing
    public void setIntent(String intent) {
        this.intent = ChatIntent.valueOf(intent);
    }

    public String getBill() {
        return bill;
    }

    public void setBill(String bill) {
        this.bill = bill;
    }
}