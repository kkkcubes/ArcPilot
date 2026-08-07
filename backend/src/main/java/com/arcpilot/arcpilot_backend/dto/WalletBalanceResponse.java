package com.arcpilot.arcpilot_backend.dto;

public class WalletBalanceResponse {

    private String walletAddress;
    private double balance;
    private String currency;

    public WalletBalanceResponse() {
    }

    public WalletBalanceResponse(
            String walletAddress,
            double balance,
            String currency
    ) {
        this.walletAddress = walletAddress;
        this.balance = balance;
        this.currency = currency;
    }

    public String getWalletAddress() {
        return walletAddress;
    }

    public void setWalletAddress(String walletAddress) {
        this.walletAddress = walletAddress;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }
}