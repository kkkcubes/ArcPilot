package com.arcpilot.arcpilot_backend.dto.wallet;

public class WalletConnectRequest {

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