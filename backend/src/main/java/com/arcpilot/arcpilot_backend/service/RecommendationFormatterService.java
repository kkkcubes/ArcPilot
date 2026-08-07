package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;


import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class RecommendationFormatterService {

    public String format(List<RecommendationEntity> recommendations) {

        if (recommendations.isEmpty()) {
            return "You don't have any AI recommendations.";
        }

        StringBuilder builder = new StringBuilder();

        List<RecommendationEntity> sortedRecommendations =
        new ArrayList<>(recommendations);

sortedRecommendations.sort(
        Comparator.comparingInt(r -> {

            if (r.getPriority() == null) {
                return 3;
            }

            return switch (r.getPriority().toUpperCase()) {

                case "HIGH" -> 0;
                case "MEDIUM" -> 1;
                case "LOW" -> 2;
                default -> 3;
            };
        })
);

        builder.append("🤖 AI Recommendations\n\n");

        int rank = 1;

        for (RecommendationEntity recommendation : sortedRecommendations) {

            switch (rank) {

                case 1:
                    builder.append("🥇 #1 Recommendation\n\n");
                    break;

                case 2:
                    builder.append("🥈 #2 Recommendation\n\n");
                    break;

                case 3:
                    builder.append("🥉 #3 Recommendation\n\n");
                    break;

                default:
                    builder.append("⭐ Recommendation #")
                            .append(rank)
                            .append("\n\n");
            }

            builder.append("Bill            : ")
                    .append(recommendation.getBill())
                    .append("\n\n");

            rank++;

            builder.append("Action          : ")
                    .append(recommendation.getAction())
                    .append("\n");

            builder.append("Priority        : ");

            if (recommendation.getPriority() == null) {

                builder.append("N/A");

            } else {

                switch (recommendation.getPriority().toUpperCase()) {

                    case "HIGH":
                        builder.append("🔴 HIGH");
                        break;

                    case "MEDIUM":
                        builder.append("🟡 MEDIUM");
                        break;

                    case "LOW":
                        builder.append("🟢 LOW");
                        break;

                    default:
                        builder.append(recommendation.getPriority());
                }
            }

            builder.append("\n");

            builder.append("Confidence      : ");

            if (recommendation.getConfidence() != null) {
                builder.append(recommendation.getConfidence())
                        .append("%");
            } else {
                builder.append("N/A");
            }

            builder.append("\n");

            builder.append("Cash Remaining  : ");

            if (recommendation.getCashRemaining() != null) {
                builder.append(
                        String.format("%.2f USDC",
                                recommendation.getCashRemaining())
                );
            } else {
                builder.append("N/A");
            }

            builder.append("\n");

            builder.append("Risk            : ");

            if (recommendation.getRisk() != null) {
                builder.append(recommendation.getRisk());
            } else {
                builder.append("N/A");
            }

            builder.append("\n");

            builder.append("Reason          : ")
                    .append(recommendation.getReason())
                    .append("\n");

            builder.append("Status          : ")
                    .append(recommendation.getStatus())
                    .append("\n");

            builder.append("Next Action     : ");

            if ("PENDING".equalsIgnoreCase(recommendation.getStatus())) {

                builder.append("Approve ")
                        .append(recommendation.getBill())
                        .append(" recommendation");

            } else {

                builder.append("No action required");

            }

            builder.append("\n\n");

            builder.append("--------------------------------------------------")
                    .append("\n\n");
        }

        return builder.toString();
    }
}