package com.arcpilot.arcpilot_backend.dto.agent;

import com.arcpilot.arcpilot_backend.dto.recommendation.Recommendation;

import java.util.List;

public class AnalyzeResponse {

    private List<Recommendation> recommendations;

    public AnalyzeResponse() {
    }

    public AnalyzeResponse(List<Recommendation> recommendations) {
        this.recommendations = recommendations;
    }

    public List<Recommendation> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<Recommendation> recommendations) {
        this.recommendations = recommendations;
    }
}