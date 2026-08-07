package com.arcpilot.arcpilot_backend.dto.circle;

public class TransferResponse {

    private String id;

    private String state;

    private String txHash;

    public TransferResponse() {
    }

    public String getId() {
        return id;
    }

    public String getState() {
        return state;
    }

    public String getTxHash() {
        return txHash;
    }

    public void setId(String id) {
        this.id = id;
    }

    public void setState(String state) {
        this.state = state;
    }

    public void setTxHash(String txHash) {
        this.txHash = txHash;
    }
}