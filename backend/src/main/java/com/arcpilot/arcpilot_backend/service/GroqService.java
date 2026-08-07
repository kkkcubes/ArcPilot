package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.config.GroqConfig;
import com.arcpilot.arcpilot_backend.dto.groq.GroqRequest;
import com.arcpilot.arcpilot_backend.dto.groq.GroqResponse;
import com.arcpilot.arcpilot_backend.dto.groq.Message;
import org.springframework.http.HttpHeaders;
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
     * Currently uses the same Groq model as chat().
     * Keeping a separate method makes the code easier to extend later.
     */
    public String detectIntent(String prompt) {
        return executePrompt(prompt);
    }

    /**
 * AI bill analysis response.
 * Uses the same Groq model but keeps the responsibility separate.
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

        GroqResponse response = restClient.post()
                .uri("/openai/v1/chat/completions")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + groqConfig.getApiKey())
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .body(GroqResponse.class);

        if (response == null
                || response.getChoices() == null
                || response.getChoices().isEmpty()) {

            return "No response from Groq";
        }

        return response.getChoices()
                .get(0)
                .getMessage()
                .getContent();
    }
}