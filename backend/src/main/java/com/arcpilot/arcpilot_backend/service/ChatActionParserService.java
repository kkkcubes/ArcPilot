package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.chat.ChatAction;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

@Service
public class ChatActionParserService {

    private final ObjectMapper objectMapper = new ObjectMapper();

    public ChatAction parse(String response) {

        try {
            return objectMapper.readValue(
                    response,
                    ChatAction.class
            );
        } catch (Exception e) {

            ChatAction action = new ChatAction();
            action.setIntent(com.arcpilot.arcpilot_backend.dto.chat.ChatIntent.CHAT);
            action.setBill(null);

            return action;
        }
    }
}