package com.arcpilot.arcpilot_backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "ai_recommendations")
public class RecommendationEntity {

    @Id
    private String id;

    private String userId;

    private String bill;

    private String action;

private String priority;

private Integer confidence;

private Double cashRemaining;

private String risk;

private String reason;

private String status;

    private LocalDateTime createdAt;

    public RecommendationEntity() {
        this.id = UUID.randomUUID().toString();
        this.status = "PENDING";
        this.createdAt = LocalDateTime.now();
    }

    public RecommendationEntity(
            String userId,
            String bill,
            String action,
            String reason
    ) {
        this();
        this.userId = userId;
        this.bill = bill;
        this.action = action;
        this.reason = reason;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getBill() {
        return bill;
    }

    public void setBill(String bill) {
        this.bill = bill;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getPriority() {
    return priority;
}

public void setPriority(String priority) {
    this.priority = priority;
}

public Integer getConfidence() {
    return confidence;
}

public void setConfidence(Integer confidence) {
    this.confidence = confidence;
}

public Double getCashRemaining() {
    return cashRemaining;
}

public void setCashRemaining(Double cashRemaining) {
    this.cashRemaining = cashRemaining;
}

public String getRisk() {
    return risk;
}

public void setRisk(String risk) {
    this.risk = risk;
}

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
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

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}