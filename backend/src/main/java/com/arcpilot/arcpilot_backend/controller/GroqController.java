package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.dto.groq.ChatRequest;
import com.arcpilot.arcpilot_backend.service.ChatService;
import com.arcpilot.arcpilot_backend.service.GroqService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/groq")
public class GroqController {

    private final GroqService groqService;
    private final ChatService chatService;

    public GroqController(
            GroqService groqService,
            ChatService chatService
    ) {
        this.groqService = groqService;
        this.chatService = chatService;
    }

    @GetMapping("/test")
    public String testGroq() {
        return groqService.chat("Reply with exactly one word: Hello");
    }

    @PostMapping("/chat")
    public String chat(
            @RequestBody ChatRequest request
    ) {
        return chatService.chat(request.getMessage());
    }
}