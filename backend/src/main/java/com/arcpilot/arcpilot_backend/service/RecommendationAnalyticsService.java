package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationAnalyticsResponse;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecommendationAnalyticsService {

    public RecommendationAnalyticsResponse generateAnalytics(
            List<RecommendationEntity> recommendations
    ) {

        RecommendationAnalyticsResponse response =
                new RecommendationAnalyticsResponse();

        response.setTotalRecommendations(
                recommendations.size()
        );

        response.setApprovedRecommendations(
                recommendations.stream()
                        .filter(r ->
                                "APPROVED".equalsIgnoreCase(r.getStatus()))
                        .count()
        );

        response.setPendingRecommendations(
                recommendations.stream()
                        .filter(r ->
                                "PENDING".equalsIgnoreCase(r.getStatus()))
                        .count()
        );

        response.setPayRecommendations(
                recommendations.stream()
                        .filter(r ->
                                "PAY".equalsIgnoreCase(r.getAction()))
                        .count()
        );

        response.setDelayRecommendations(
                recommendations.stream()
                        .filter(r ->
                                "DELAY".equalsIgnoreCase(r.getAction()))
                        .count()
        );

        response.setScheduleRecommendations(
                recommendations.stream()
                        .filter(r ->
                                "SCHEDULE".equalsIgnoreCase(r.getAction()))
                        .count()
        );

        response.setHighPriority(
                recommendations.stream()
                        .filter(r ->
                                "HIGH".equalsIgnoreCase(r.getPriority()))
                        .count()
        );

        response.setMediumPriority(
                recommendations.stream()
                        .filter(r ->
                                "MEDIUM".equalsIgnoreCase(r.getPriority()))
                        .count()
        );

        response.setLowPriority(
                recommendations.stream()
                        .filter(r ->
                                "LOW".equalsIgnoreCase(r.getPriority()))
                        .count()
        );

        return response;
    }
}