package com.arcpilot.arcpilot_backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "payments")
public class PaymentEntity {

    @Id
    private String id;

    private String recommendationId;

    private String userId;

    private String billTitle;

    private Double amount;

    private String recipientWallet;

    private String txHash;

    private String explorerUrl;

    private String network;

    private String asset;

    private String status;

    private LocalDateTime createdAt;

    public PaymentEntity() {
        this.id = UUID.randomUUID().toString();
        this.asset = "USDC";
        this.network = "Arc";
        this.status = "PENDING";
        this.createdAt = LocalDateTime.now();
    }

    public String getId() {
        return id;
    }

    public String getRecommendationId() {
        return recommendationId;
    }

    public void setRecommendationId(String recommendationId) {
        this.recommendationId = recommendationId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getBillTitle() {
        return billTitle;
    }

    public void setBillTitle(String billTitle) {
        this.billTitle = billTitle;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getRecipientWallet() {
        return recipientWallet;
    }

    public void setRecipientWallet(String recipientWallet) {
        this.recipientWallet = recipientWallet;
    }

    public String getTxHash() {
        return txHash;
    }

    public void setTxHash(String txHash) {
        this.txHash = txHash;
    }

    public String getExplorerUrl() {
    return explorerUrl;
}

public void setExplorerUrl(String explorerUrl) {
    this.explorerUrl = explorerUrl;
}

    public String getNetwork() {
        return network;
    }

    public String getAsset() {
        return asset;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}