package com.arcpilot.arcpilot_backend.service.ai;

import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PromptBuilderService {

    /**
     * Converts database bills into a readable format for the LLM.
     */
    public String buildBillsText(List<Bill> bills) {

        StringBuilder builder = new StringBuilder();

        for (Bill bill : bills) {

            builder.append("Title: ")
                    .append(bill.getTitle())
                    .append("\n");

            builder.append("Amount: $")
                    .append(bill.getAmount())
                    .append("\n");

            builder.append("Due Date: ")
                    .append(bill.getDueDate())
                    .append("\n");

            builder.append("Priority: ")
                    .append(bill.getPriority())
                    .append("\n");

            builder.append("Category: ")
                    .append(bill.getCategory())
                    .append("\n");

            builder.append("Recurring: ")
                    .append(bill.getRecurring())
                    .append("\n\n");
        }

        return builder.toString();
    }

public String buildTreasuryPrompt(
        Double balance,
        Double reserve,
        String bills,
        Double expectedIncome
) {

    return """
You are an AI Treasury Agent.

Your job is to decide which bills should be paid.

Balance:
%s

Emergency Reserve:
%s

Bills:
%s

Expected Income:
%s

Return ONLY valid JSON.

Do NOT return markdown.

Do NOT use ```.

Do NOT explain anything.

Return exactly like this:

[
  {
    "bill":"Internet",
    "action":"PAY",
    "reason":"Due today"
  }
]

Allowed actions:

PAY
DELAY
SCHEDULE
""".formatted(
            balance,
            reserve,
            bills,
            expectedIncome
    );
}
}