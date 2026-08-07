package com.arcpilot.arcpilot_backend.dto;

public class AiRequest {

    private double walletBalance;

    private double reserveAmount;

    public AiRequest() {
    }

    public AiRequest(
            double walletBalance,
            double reserveAmount
    ) {
        this.walletBalance = walletBalance;
        this.reserveAmount = reserveAmount;
    }

    public double getWalletBalance() {
        return walletBalance;
    }

    public void setWalletBalance(double walletBalance) {
        this.walletBalance = walletBalance;
    }

    public double getReserveAmount() {
        return reserveAmount;
    }

    public void setReserveAmount(double reserveAmount) {
        this.reserveAmount = reserveAmount;
    }
}