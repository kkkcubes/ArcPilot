package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecommendationPromptBuilderService {

    public String buildPrompt(
            WalletBalanceResponse wallet,
            List<Bill> bills
    ) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
You are ArcPilot, an AI Treasury Agent.

Your responsibility is to recommend the smartest payment strategy for the user's bills.

Analyze:

- Current USDC balance
- Bill amount
- Due date
- Bill priority

For EVERY bill, choose exactly ONE action:

- PAY
- DELAY
- SCHEDULE

Decision Guidelines:

1. HIGH priority bills that are due soon should normally be PAY.
2. If the wallet balance is insufficient, prefer DELAY or SCHEDULE.
3. Never recommend PAY if it would create a negative remaining balance.
4. Consider due dates before priorities when both conflict.
5. Keep recommendations financially safe and realistic.

Return ONLY a JSON array.

Each object MUST contain exactly these fields:

bill
action
priority
confidence
cashRemaining
risk
reason

Field definitions:

priority:
HIGH
MEDIUM
LOW

confidence:
Integer between 0 and 100.

cashRemaining:
Remaining USDC after paying this bill.
If action is DELAY or SCHEDULE, return the current wallet balance.

risk:
Very short consequence of delaying.

Examples:
Late fee tomorrow
Service interruption
No immediate risk

reason:
One concise sentence explaining the recommendation.

Example:

[
  {
    "bill":"Internet",
    "action":"PAY",
    "priority":"HIGH",
    "confidence":97,
    "cashRemaining":420.50,
    "risk":"Late fee tomorrow",
    "reason":"Due tomorrow and sufficient USDC balance."
  }
]

USDC Balance:
""");

        prompt.append(wallet.getBalance())
                .append(" ")
                .append(wallet.getCurrency())
                .append("\n\n");

        prompt.append("Bills:\n");

        for (Bill bill : bills) {

            prompt.append("- ")
                    .append(bill.getTitle())
                    .append(" | ")
                    .append(bill.getAmount())
                    .append(" USDC")
                    .append(" | Due: ")
                    .append(bill.getDueDate())
                    .append(" | Priority: ")
                    .append(bill.getPriority())
                    .append("\n");
        }

        return prompt.toString();
    }
}