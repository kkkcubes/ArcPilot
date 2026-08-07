package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import com.arcpilot.arcpilot_backend.repository.RecommendationRepository;
import org.springframework.stereotype.Service;
import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationDto;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final RecommendationPromptBuilderService recommendationPromptBuilderService;
private final RecommendationParserService recommendationParserService;
private final GroqService groqService;

    public RecommendationService(
        RecommendationRepository recommendationRepository,
        RecommendationPromptBuilderService recommendationPromptBuilderService,
        RecommendationParserService recommendationParserService,
        GroqService groqService
) {
    this.recommendationRepository = recommendationRepository;
    this.recommendationPromptBuilderService = recommendationPromptBuilderService;
    this.recommendationParserService = recommendationParserService;
    this.groqService = groqService;
}

    public RecommendationEntity save(
            RecommendationEntity recommendation
    ) {
        return recommendationRepository.save(recommendation);
    }

    public List<RecommendationEntity> getAllRecommendations() {
        return recommendationRepository.findAll();
    }

    public List<RecommendationEntity> getRecommendationsByUser(
            String userId
    ) {
        return recommendationRepository
                .findByUserIdOrderByCreatedAtDesc(userId);
    }

    public RecommendationEntity getRecommendationById(
            String id
    ) {
        return recommendationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Recommendation not found"
                        ));
    }

    /**
     * Existing approval method (used by REST APIs or future features)
     */
    public RecommendationEntity approveRecommendation(
            String id
    ) {

        RecommendationEntity recommendation =
                recommendationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Recommendation not found"
                                ));

        recommendation.setStatus("APPROVED");

        return recommendationRepository.save(recommendation);
    }

    /**
     * AI Chat approval method.
     * Approves the pending recommendation for the specified bill.
     */
    public RecommendationEntity approveRecommendation(
            String userId,
            String bill
    ) {

        RecommendationEntity recommendation =
                recommendationRepository
                        .findFirstByUserIdAndBillIgnoreCaseAndStatus(
                                userId,
                                bill,
                                "PENDING"
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Pending recommendation not found for bill: " + bill
                                ));

        recommendation.setStatus("APPROVED");

        return recommendationRepository.save(recommendation);
    }

    @Transactional
public List<RecommendationEntity> generateRecommendations(
        User user,
        WalletBalanceResponse wallet,
        List<Bill> bills
) { 
        
    String prompt = recommendationPromptBuilderService.buildPrompt(
            wallet,
            bills
    );

    String aiResponse = groqService.analyzeBills(prompt);

    List<RecommendationDto> recommendations =
            recommendationParserService.parse(aiResponse);

            recommendationRepository.deleteByUserIdAndStatus(
        user.getId(),
        "PENDING"
);

    for (RecommendationDto dto : recommendations) {

        RecommendationEntity recommendation =
        new RecommendationEntity();

recommendation.setUserId(user.getId());
recommendation.setBill(dto.getBill());
recommendation.setAction(dto.getAction());

recommendation.setPriority(dto.getPriority());
recommendation.setConfidence(dto.getConfidence());
recommendation.setCashRemaining(dto.getCashRemaining());
recommendation.setRisk(dto.getRisk());

recommendation.setReason(dto.getReason());
recommendation.setStatus("PENDING");

recommendationRepository.save(recommendation);
    }

    return recommendationRepository
            .findByUserIdOrderByCreatedAtDesc(
                    user.getId()
            );
}

public void deleteRecommendation(
        String userId,
        String bill
) {

    RecommendationEntity recommendation =
            recommendationRepository
                    .findFirstByUserIdAndBillIgnoreCase(
                            userId,
                            bill
                    )
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Recommendation not found for bill: " + bill
                            )
                    );

    recommendationRepository.delete(recommendation);
}

    public void deleteRecommendation(
            String id
    ) {
        recommendationRepository.deleteById(id);
    }
}