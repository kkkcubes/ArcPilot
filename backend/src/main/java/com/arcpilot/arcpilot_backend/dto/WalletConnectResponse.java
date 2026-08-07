package com.arcpilot.arcpilot_backend.dto;

public class WalletConnectResponse {

    private String walletAddress;
    private boolean connected;

    public WalletConnectResponse() {
    }

    public WalletConnectResponse(String walletAddress, boolean connected) {
        this.walletAddress = walletAddress;
        this.connected = connected;
    }

    public String getWalletAddress() {
        return walletAddress;
    }

    public void setWalletAddress(String walletAddress) {
        this.walletAddress = walletAddress;
    }

    public boolean isConnected() {
        return connected;
    }

    public void setConnected(boolean connected) {
        this.connected = connected;
    }
}