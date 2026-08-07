package com.arcpilot.arcpilot_backend.service.circle;

import com.arcpilot.arcpilot_backend.config.CircleConfig;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class CircleService {

    private final CircleConfig circleConfig;
    private final RestClient restClient;

    public CircleService(CircleConfig circleConfig) {

        this.circleConfig = circleConfig;

        this.restClient = RestClient.builder()
                .baseUrl(circleConfig.getBaseUrl())
                .build();
    }

    public String getApiKey() {
        return circleConfig.getApiKey();
    }

    public RestClient getRestClient() {
        return restClient;
    }

    public HttpHeaders createHeaders() {

        HttpHeaders headers = new HttpHeaders();

        headers.setBearerAuth(circleConfig.getApiKey());

        headers.setContentType(MediaType.APPLICATION_JSON);

        return headers;
    }
}