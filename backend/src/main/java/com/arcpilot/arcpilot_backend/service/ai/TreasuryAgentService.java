package com.arcpilot.arcpilot_backend.service.ai;

import com.arcpilot.arcpilot_backend.dto.recommendation.Recommendation;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import com.arcpilot.arcpilot_backend.repository.BillRepository;
import com.arcpilot.arcpilot_backend.service.GroqService;
import com.arcpilot.arcpilot_backend.service.RecommendationService;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@Service
public class TreasuryAgentService {

    private final PromptBuilderService promptBuilderService;
    private final GroqService groqService;
    private final BillRepository billRepository;
    private final RecommendationService recommendationService;

    public TreasuryAgentService(
            PromptBuilderService promptBuilderService,
            GroqService groqService,
            BillRepository billRepository,
            RecommendationService recommendationService
    ) {
        this.promptBuilderService = promptBuilderService;
        this.groqService = groqService;
        this.billRepository = billRepository;
        this.recommendationService = recommendationService;
    }

    public List<Recommendation> analyzeTreasury(
            Double balance,
            Double reserve,
            String bills,
            Double expectedIncome
    ) {

        List<Bill> billList = billRepository.findAll();

        String billsText = promptBuilderService.buildBillsText(billList);

        String prompt = promptBuilderService.buildTreasuryPrompt(
                balance,
                reserve,
                billsText,
                expectedIncome
        );

        String response = groqService.chat(prompt);

        ObjectMapper mapper = new ObjectMapper();

        try {

            List<Recommendation> recommendations =
                    mapper.readValue(
                            response,
                            new TypeReference<List<Recommendation>>() {}
                    );

            for (Recommendation dto : recommendations) {

                RecommendationEntity entity =
                        new RecommendationEntity(
                                "demo-user",
                                dto.getBill(),
                                dto.getAction(),
                                dto.getReason()
                        );

                recommendationService.save(entity);
            }

            return recommendations;

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to parse AI response",
                    e
            );

        }
    }
}