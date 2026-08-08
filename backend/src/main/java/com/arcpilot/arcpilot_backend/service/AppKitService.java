package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.SendPaymentRequest;
import com.arcpilot.arcpilot_backend.dto.SendPaymentResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClient;

@Service
public class AppKitService {

    private static final Logger log =
            LoggerFactory.getLogger(AppKitService.class);

    private final RestClient restClient;

    public AppKitService(
            @Value("${appkit.base-url:http://localhost:4000}") String appKitBaseUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(appKitBaseUrl)
                .build();

        log.info("AppKit Service URL: {}", appKitBaseUrl);
    }

    public SendPaymentResponse sendPayment(SendPaymentRequest request) {

        try {

            SendPaymentResponse response = restClient.post()
                    .uri("/send")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(request)
                    .retrieve()
                    .body(SendPaymentResponse.class);

            log.info("Payment completed successfully");
            log.info("State: {}", response.getState());
            log.info("Transaction Hash: {}", response.getTxHash());
            log.info("Explorer URL: {}", response.getExplorerUrl());

            return response;

        } catch (HttpStatusCodeException ex) {

            log.error(
                    "AppKit payment request failed: {}",
                    ex.getResponseBodyAsString()
            );

            SendPaymentResponse response = new SendPaymentResponse();
            response.setError(ex.getResponseBodyAsString());

            return response;
        }
    }
}