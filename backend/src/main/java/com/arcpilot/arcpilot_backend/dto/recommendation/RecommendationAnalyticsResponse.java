package com.arcpilot.arcpilot_backend.dto.recommendation;

public class RecommendationAnalyticsResponse {

    private long totalRecommendations;

    private long approvedRecommendations;

    private long pendingRecommendations;

    private long payRecommendations;

    private long delayRecommendations;

    private long scheduleRecommendations;

    private long highPriority;

    private long mediumPriority;

    private long lowPriority;

    public RecommendationAnalyticsResponse() {
    }

    public long getTotalRecommendations() {
        return totalRecommendations;
    }

    public void setTotalRecommendations(long totalRecommendations) {
        this.totalRecommendations = totalRecommendations;
    }

    public long getApprovedRecommendations() {
        return approvedRecommendations;
    }

    public void setApprovedRecommendations(long approvedRecommendations) {
        this.approvedRecommendations = approvedRecommendations;
    }

    public long getPendingRecommendations() {
        return pendingRecommendations;
    }

    public void setPendingRecommendations(long pendingRecommendations) {
        this.pendingRecommendations = pendingRecommendations;
    }

    public long getPayRecommendations() {
        return payRecommendations;
    }

    public void setPayRecommendations(long payRecommendations) {
        this.payRecommendations = payRecommendations;
    }

    public long getDelayRecommendations() {
        return delayRecommendations;
    }

    public void setDelayRecommendations(long delayRecommendations) {
        this.delayRecommendations = delayRecommendations;
    }

    public long getScheduleRecommendations() {
        return scheduleRecommendations;
    }

    public void setScheduleRecommendations(long scheduleRecommendations) {
        this.scheduleRecommendations = scheduleRecommendations;
    }

    public long getHighPriority() {
        return highPriority;
    }

    public void setHighPriority(long highPriority) {
        this.highPriority = highPriority;
    }

    public long getMediumPriority() {
        return mediumPriority;
    }

    public void setMediumPriority(long mediumPriority) {
        this.mediumPriority = mediumPriority;
    }

    public long getLowPriority() {
        return lowPriority;
    }

    public void setLowPriority(long lowPriority) {
        this.lowPriority = lowPriority;
    }
}