package com.arcpilot.arcpilot_backend.dto.circle;

public class WalletBalance {

    private String token;

    private Double amount;

    public WalletBalance() {
    }

    public WalletBalance(String token, Double amount) {
        this.token = token;
        this.amount = amount;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}