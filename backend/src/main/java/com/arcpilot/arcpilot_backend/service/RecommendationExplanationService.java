package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationExplanationResponse;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;

@Service
public class RecommendationExplanationService {

    public RecommendationExplanationResponse generateExplanation(
            RecommendationEntity recommendation
    ) {

        RecommendationExplanationResponse response =
                new RecommendationExplanationResponse();

        if (recommendation.getPriority() != null) {
            response.getReasons().add(
                    "Priority: " + recommendation.getPriority()
            );
        }

        if (recommendation.getRisk() != null &&
                !recommendation.getRisk().isBlank()) {
            response.getReasons().add(
                    "Risk: " + recommendation.getRisk()
            );
        }

        if (recommendation.getReason() != null &&
                !recommendation.getReason().isBlank()) {
            response.getReasons().add(
                    recommendation.getReason()
            );
        }

        if (recommendation.getConfidence() != null) {
            response.getReasons().add(
                    "AI Confidence: " +
                    recommendation.getConfidence() + "%"
            );
        }

        if ("PAY".equalsIgnoreCase(recommendation.getAction())) {
            response.getReasons().add(
                    "AI recommends paying this bill now."
            );
        } else if ("DELAY".equalsIgnoreCase(recommendation.getAction())) {
            response.getReasons().add(
                    "AI recommends delaying this payment."
            );
        } else if ("SCHEDULE".equalsIgnoreCase(recommendation.getAction())) {
            response.getReasons().add(
                    "AI recommends scheduling this payment."
            );
        }

        return response;
    }
}