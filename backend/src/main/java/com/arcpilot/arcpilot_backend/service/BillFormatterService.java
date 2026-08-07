package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BillFormatterService {

    public String format(List<Bill> bills) {

        if (bills.isEmpty()) {
            return "You don't have any bills.";
        }

        StringBuilder builder = new StringBuilder();

        builder.append("Your Bills:\n\n");

        for (Bill bill : bills) {

            builder.append("• ")
                    .append(bill.getTitle())
                    .append("\n");

            builder.append("  Amount : ")
                    .append(bill.getAmount())
                    .append("\n");

            builder.append("  Priority : ")
                    .append(bill.getPriority())
                    .append("\n");

            builder.append("  Due Date : ")
                    .append(bill.getDueDate())
                    .append("\n\n");
        }

        return builder.toString();
    }
}