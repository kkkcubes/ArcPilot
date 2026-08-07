package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.PaymentEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentFormatterService {

    public String format(List<PaymentEntity> payments) {

        if (payments == null || payments.isEmpty()) {
            return """
                    You don't have any payment history yet.
                    """;
        }

        StringBuilder builder = new StringBuilder();

        builder.append("Recent Payments\n\n");

        int count = 1;

        for (PaymentEntity payment : payments) {

            builder.append(count++)
                    .append(". ")
                    .append(payment.getBillTitle())
                    .append("\n");

            builder.append("   Amount : ")
                    .append(String.format("%.2f", payment.getAmount()))
                    .append(" ")
                    .append(payment.getAsset())
                    .append("\n");

            builder.append("   Status : ")
                    .append(payment.getStatus())
                    .append("\n");

            builder.append("   Network: ")
                    .append(payment.getNetwork())
                    .append("\n");

            if (payment.getTxHash() != null) {
                builder.append("   TxHash : ")
                        .append(payment.getTxHash())
                        .append("\n");
            }

            builder.append("\n");
        }

        return builder.toString();
    }
}