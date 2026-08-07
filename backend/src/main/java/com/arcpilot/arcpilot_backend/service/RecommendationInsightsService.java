package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationInsightsResponse;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class RecommendationInsightsService {

    public RecommendationInsightsResponse generateInsights(
            List<RecommendationEntity> recommendations
    ) {

        List<String> summary = new ArrayList<>();

        if (recommendations.isEmpty()) {

            summary.add("No AI recommendations available.");

            return new RecommendationInsightsResponse(summary);
        }

        long highPriorityCount =
                recommendations.stream()
                        .filter(r -> "HIGH".equalsIgnoreCase(r.getPriority()))
                        .count();

        if (highPriorityCount > 0) {
            summary.add(
                    highPriorityCount
                            + " HIGH priority bill(s) detected."
            );
        }

        recommendations.stream()
                .max(
                        Comparator.comparing(
                                RecommendationEntity::getConfidence,
                                Comparator.nullsLast(Integer::compareTo)
                        )
                )
                .ifPresent(best ->
                        summary.add(
                                "Highest confidence recommendation: "
                                        + best.getAction()
                                        + " "
                                        + best.getBill()
                                        + " ("
                                        + best.getConfidence()
                                        + "%)"
                        )
                );

        recommendations.stream()
                .filter(r -> r.getCashRemaining() != null)
                .findFirst()
                .ifPresent(r ->
                        summary.add(
                                String.format(
                                        "Estimated remaining balance: %.2f USDC",
                                        r.getCashRemaining()
                                )
                        )
                );

        recommendations.stream()
                .filter(r -> r.getRisk() != null && !r.getRisk().isBlank())
                .findFirst()
                .ifPresent(r ->
                        summary.add(
                                "Primary risk: " + r.getRisk()
                        )
                );

        return new RecommendationInsightsResponse(summary);
    }
}