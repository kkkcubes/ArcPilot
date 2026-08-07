package com.arcpilot.arcpilot_backend.dto;

public class AiResponse {

    private String bill;

    private String action;

    private String reason;

    public AiResponse() {
    }

    public AiResponse(
            String bill,
            String action,
            String reason
    ) {
        this.bill = bill;
        this.action = action;
        this.reason = reason;
    }

    public String getBill() {
        return bill;
    }

    public void setBill(String bill) {
        this.bill = bill;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}