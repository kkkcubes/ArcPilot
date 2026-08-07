package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.AiRequest;
import com.arcpilot.arcpilot_backend.dto.AiResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.repository.BillRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AiService {

    private final BillRepository billRepository;

    public AiService(BillRepository billRepository) {
        this.billRepository = billRepository;
    }

    public List<AiResponse> analyze(
        User user,
        AiRequest request
) {

    List<Bill> bills = billRepository.findByUserId(user.getId());

    List<AiResponse> recommendations = new ArrayList<>();

    double availableBalance =
            request.getWalletBalance() - request.getReserveAmount();

    for (Bill bill : bills) {

        String action;
        String reason;

        if (bill.getAmount() <= availableBalance) {

            action = "PAY";

            if ("High".equalsIgnoreCase(bill.getPriority())) {
                reason = "High priority and sufficient balance.";
            } else {
                reason = "Sufficient balance available.";
            }

            availableBalance -= bill.getAmount();

        } else {

            action = "DELAY";
            reason = "Not enough balance after keeping reserve.";
        }

        recommendations.add(
                new AiResponse(
                        bill.getTitle(),
                        action,
                        reason
                )
        );
    }

    return recommendations;
}
}