package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import com.arcpilot.arcpilot_backend.service.RecommendationService;
import org.springframework.web.bind.annotation.*;
import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.service.BillService;
import com.arcpilot.arcpilot_backend.service.WalletService;
import org.springframework.security.core.Authentication;
import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationInsightsResponse;
import com.arcpilot.arcpilot_backend.service.RecommendationInsightsService;
import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationAnalyticsResponse;
import com.arcpilot.arcpilot_backend.service.RecommendationAnalyticsService;
import com.arcpilot.arcpilot_backend.dto.recommendation.WalletForecastResponse;
import com.arcpilot.arcpilot_backend.service.WalletForecastService;
import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationExplanationResponse;
import com.arcpilot.arcpilot_backend.service.RecommendationExplanationService;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "http://localhost:5173")
public class RecommendationController {

    private final RecommendationService recommendationService;
    private final RecommendationInsightsService recommendationInsightsService;
    private final RecommendationAnalyticsService recommendationAnalyticsService;
    private final WalletForecastService walletForecastService;
    private final RecommendationExplanationService recommendationExplanationService;
    private final WalletService walletService;
private final BillService billService;

    public RecommendationController(
        RecommendationService recommendationService,
        RecommendationInsightsService recommendationInsightsService,
        RecommendationAnalyticsService recommendationAnalyticsService,
        WalletForecastService walletForecastService,
        RecommendationExplanationService recommendationExplanationService,
        WalletService walletService,
        BillService billService
) {
    this.recommendationService = recommendationService;
    this.recommendationInsightsService = recommendationInsightsService;
    this.recommendationAnalyticsService = recommendationAnalyticsService;
    this.walletForecastService = walletForecastService;
    this.recommendationExplanationService = recommendationExplanationService;
    this.walletService = walletService;
    this.billService = billService;
}

    @GetMapping
    public List<RecommendationEntity> getAllRecommendations() {
        return recommendationService.getAllRecommendations();
    }

    @GetMapping("/{id}")
    public RecommendationEntity getRecommendation(
            @PathVariable String id
    ) {
        return recommendationService.getRecommendationById(id);
    }

    @PostMapping("/{id}/approve")
    public RecommendationEntity approveRecommendation(
            @PathVariable String id
    ) {
        return recommendationService.approveRecommendation(id);
    }

    @DeleteMapping("/{id}")
    public void deleteRecommendation(
            @PathVariable String id
    ) {
        recommendationService.deleteRecommendation(id);
    }

    @PostMapping("/analyze")
public List<RecommendationEntity> analyzeRecommendations(
        Authentication authentication
) {

    User user = (User) authentication.getPrincipal();

    WalletBalanceResponse wallet =
            walletService.getWalletBalance(user);

    List<Bill> bills =
            billService.getAllBills(user);

    return recommendationService.generateRecommendations(
            user,
            wallet,
            bills
    );
}

@GetMapping("/insights")
public RecommendationInsightsResponse getInsights() {

    List<RecommendationEntity> recommendations =
            recommendationService.getAllRecommendations();

    return recommendationInsightsService.generateInsights(
            recommendations
    );
}

@GetMapping("/analytics")
public RecommendationAnalyticsResponse getAnalytics() {

    return recommendationAnalyticsService.generateAnalytics(
            recommendationService.getAllRecommendations()
    );
}

@GetMapping("/forecast")
public WalletForecastResponse getForecast(
        Authentication authentication
) {

    User user = (User) authentication.getPrincipal();

    WalletBalanceResponse wallet =
            walletService.getWalletBalance(user);

    List<Bill> bills =
            billService.getAllBills(user);

    List<RecommendationEntity> recommendations =
            recommendationService.getAllRecommendations();

    return walletForecastService.generateForecast(
            wallet,
            bills,
            recommendations
    );
}

@GetMapping("/{id}/explanation")
public RecommendationExplanationResponse getExplanation(
        @PathVariable String id
) {

    RecommendationEntity recommendation =
            recommendationService.getRecommendationById(id);

    return recommendationExplanationService.generateExplanation(
            recommendation
    );
}
}