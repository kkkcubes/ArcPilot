package com.arcpilot.arcpilot_backend.dto.recommendation;

public class RecommendationDto {

    private String bill;
    private String action;
    private String reason;

    // New AI fields
    private String priority;
    private Integer confidence;
    private Double cashRemaining;
    private String risk;

    public RecommendationDto() {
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

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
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
}