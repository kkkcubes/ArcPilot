package com.arcpilot.arcpilot_backend.dto;

import jakarta.validation.constraints.NotBlank;

public class WalletConnectRequest {

    @NotBlank(message = "Wallet address is required")
    private String walletAddress;

    public WalletConnectRequest() {
    }

    public String getWalletAddress() {
        return walletAddress;
    }

    public void setWalletAddress(String walletAddress) {
        this.walletAddress = walletAddress;
    }
}