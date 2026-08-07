package com.arcpilot.arcpilot_backend.dto.recommendation;

import java.util.List;

public class RecommendationInsightsResponse {

    private List<String> summary;

    public RecommendationInsightsResponse() {
    }

    public RecommendationInsightsResponse(List<String> summary) {
        this.summary = summary;
    }

    public List<String> getSummary() {
        return summary;
    }

    public void setSummary(List<String> summary) {
        this.summary = summary;
    }
}