package com.arcpilot.arcpilot_backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CircleConfig {

    @Value("${circle.api.key}")
    private String apiKey;

    @Value("${circle.base.url}")
    private String baseUrl;

    public String getApiKey() {
        return apiKey;
    }

    public String getBaseUrl() {
        return baseUrl;
    }
}