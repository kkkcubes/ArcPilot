package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.recommendation.RecommendationDto;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecommendationParserService {

    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<RecommendationDto> parse(
            String aiResponse
    ) {

        try {

            return objectMapper.readValue(
                    aiResponse,
                    new TypeReference<List<RecommendationDto>>() {}
            );

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to parse AI recommendations.",
                    e
            );
        }
    }
}