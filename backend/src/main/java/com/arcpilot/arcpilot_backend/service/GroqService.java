package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.config.GroqConfig;
import com.arcpilot.arcpilot_backend.dto.groq.GroqRequest;
import com.arcpilot.arcpilot_backend.dto.groq.GroqResponse;
import com.arcpilot.arcpilot_backend.dto.groq.Message;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class GroqService {

    private static final String MODEL = "llama-3.3-70b-versatile";

    private final GroqConfig groqConfig;
    private final RestClient restClient;

    public GroqService(GroqConfig groqConfig) {
        this.groqConfig = groqConfig;

        this.restClient = RestClient.builder()
                .baseUrl("https://api.groq.com")
                .build();
    }

    /**
     * General AI chat response.
     */
    public String chat(String prompt) {
        return executePrompt(prompt);
    }

    /**
     * Intent classification response.
     */
    public String detectIntent(String prompt) {
        return executePrompt(prompt);
    }

    /**
     * AI bill analysis response.
     */
    public String analyzeBills(String prompt) {
        return executePrompt(prompt);
    }

    /**
     * Shared Groq API call.
     */
    private String executePrompt(String prompt) {

        GroqRequest request = new GroqRequest(
                MODEL,
                List.of(
                        new Message(
                                "user",
                                prompt
                        )
                )
        );

        try {

            GroqResponse response = restClient.post()
                    .uri("/openai/v1/chat/completions")
                    .header(
                            HttpHeaders.AUTHORIZATION,
                            "Bearer " + groqConfig.getApiKey()
                    )
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(request)
                    .retrieve()
                    .body(GroqResponse.class);

            if (response == null
                    || response.getChoices() == null
                    || response.getChoices().isEmpty()
                    || response.getChoices().get(0).getMessage() == null) {

                throw new RuntimeException(
                        "Groq returned an empty response."
                );
            }

            String content =
                    response.getChoices()
                            .get(0)
                            .getMessage()
                            .getContent();

            if (content == null || content.isBlank()) {
                throw new RuntimeException(
                        "Groq returned empty content."
                );
            }

            return content;

        } catch (org.springframework.web.client.HttpClientErrorException.TooManyRequests e) {

            String retryAfter =
                    e.getResponseHeaders() != null
                            ? e.getResponseHeaders().getFirst("retry-after")
                            : null;

            System.err.println("========== GROQ RATE LIMIT ==========");
            System.err.println("HTTP Status: 429");
            System.err.println("Retry-After: " + retryAfter);
            System.err.println("Response: " + e.getResponseBodyAsString());
            System.err.println("=====================================");

            if (retryAfter != null) {
                throw new RuntimeException(
                        "Groq API rate limit reached. Please try again after "
                                + retryAfter + " seconds."
                );
            }

            throw new RuntimeException(
                    "Groq API rate limit reached. Please try again later."
            );

        } catch (org.springframework.web.client.HttpClientErrorException e) {

            System.err.println("========== GROQ CLIENT ERROR ==========");
            System.err.println("HTTP Status: " + e.getStatusCode());
            System.err.println("Response: " + e.getResponseBodyAsString());
            System.err.println("=======================================");

            throw new RuntimeException(
                    "Groq API request failed: "
                            + e.getStatusCode()
            );

        } catch (org.springframework.web.client.HttpServerErrorException e) {

            System.err.println("========== GROQ SERVER ERROR ==========");
            System.err.println("HTTP Status: " + e.getStatusCode());
            System.err.println("Response: " + e.getResponseBodyAsString());
            System.err.println("=======================================");

            throw new RuntimeException(
                    "Groq API server error. Please try again later."
            );
        }
    }
}