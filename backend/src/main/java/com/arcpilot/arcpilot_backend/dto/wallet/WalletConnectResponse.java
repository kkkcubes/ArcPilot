package com.arcpilot.arcpilot_backend.dto.wallet;

public class WalletConnectResponse {

    private boolean connected;

    private String walletAddress;

    public WalletConnectResponse() {
    }

    public WalletConnectResponse(
            boolean connected,
            String walletAddress
    ) {
        this.connected = connected;
        this.walletAddress = walletAddress;
    }

    public boolean isConnected() {
        return connected;
    }

    public void setConnected(boolean connected) {
        this.connected = connected;
    }

    public String getWalletAddress() {
        return walletAddress;
    }

    public void setWalletAddress(String walletAddress) {
        this.walletAddress = walletAddress;
    }
}