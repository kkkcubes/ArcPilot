package com.arcpilot.arcpilot_backend.dto.recommendation;

public class WalletForecastItem {

    private String title;

    private double balance;

    private String type;

    public WalletForecastItem() {
    }

    public WalletForecastItem(
            String title,
            double balance,
            String type
    ) {
        this.title = title;
        this.balance = balance;
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}