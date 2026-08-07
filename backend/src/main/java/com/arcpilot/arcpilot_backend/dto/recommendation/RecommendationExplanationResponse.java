package com.arcpilot.arcpilot_backend.dto.recommendation;

import java.util.ArrayList;
import java.util.List;

public class RecommendationExplanationResponse {

    private List<String> reasons = new ArrayList<>();

    public RecommendationExplanationResponse() {
    }

    public List<String> getReasons() {
        return reasons;
    }

    public void setReasons(List<String> reasons) {
        this.reasons = reasons;
    }
}