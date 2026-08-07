package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;
import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;

import java.util.List;

@Service
public class ChatPromptBuilderService {

    public String buildPrompt(
        WalletBalanceResponse wallet,
        List<Bill> bills,
        List<RecommendationEntity> recommendations,
        String userMessage
) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
You are ArcPilot AI Treasury Assistant.

You help users manage their treasury,
bills, USDC payments, and spending.

Current Wallet:

""");

prompt.append("- Address: ")
      .append(wallet.getWalletAddress())
      .append("\n");

prompt.append("- Balance: ")
      .append(wallet.getBalance())
      .append(" ")
      .append(wallet.getCurrency())
      .append("\n\n");

prompt.append("""
Current Bills:

""");

        if (bills.isEmpty()) {
            prompt.append("No bills available.\n");
        } else {
            for (Bill bill : bills) {
                prompt.append("- ")
                      .append(bill.getTitle())
                      .append(" | ")
                      .append(bill.getAmount())
                      .append(" USDC | ")
                      .append(bill.getStatus())
                      .append("\n");
            }
        }

        prompt.append("""

AI Recommendations:

""");

        if (recommendations.isEmpty()) {
            prompt.append("No AI recommendations available.\n");
        } else {
            for (RecommendationEntity recommendation : recommendations) {
                prompt.append("- ")
                      .append(recommendation.getBill())
                      .append(" | ")
                      .append(recommendation.getAction())
                      .append(" | ")
                      .append(recommendation.getStatus())
                      .append("\n")
                      .append("  Reason: ")
                      .append(recommendation.getReason())
                      .append("\n");
            }
        }

        prompt.append("""

User Question:

""");

        prompt.append(userMessage);

        return prompt.toString();
    }
}