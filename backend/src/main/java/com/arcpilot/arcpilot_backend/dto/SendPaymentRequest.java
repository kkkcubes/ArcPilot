package com.arcpilot.arcpilot_backend.dto;

public class SendPaymentRequest {

    private String to;
    private String amount;

    public SendPaymentRequest() {
    }

    public String getTo() {
        return to;
    }

    public void setTo(String to) {
        this.to = to;
    }

    public String getAmount() {
        return amount;
    }

    public void setAmount(String amount) {
        this.amount = amount;
    }
}