package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.dto.recommendation.WalletForecastItem;
import com.arcpilot.arcpilot_backend.dto.recommendation.WalletForecastResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WalletForecastService {

    public WalletForecastResponse generateForecast(
            WalletBalanceResponse wallet,
            List<Bill> bills,
            List<RecommendationEntity> recommendations
    ) {

        WalletForecastResponse response =
                new WalletForecastResponse();

        double balance = wallet.getBalance();

        // Current Balance
        response.getTimeline().add(
                new WalletForecastItem(
                        "Current Balance",
                        balance,
                        "BALANCE"
                )
        );

        // Apply AI recommendations
        for (RecommendationEntity recommendation : recommendations) {

            if ("PAY".equalsIgnoreCase(recommendation.getAction())) {

                Bill matchingBill = bills.stream()
                        .filter(b -> b.getTitle().equalsIgnoreCase(
                                recommendation.getBill()))
                        .findFirst()
                        .orElse(null);

                if (matchingBill != null) {

                    balance -= matchingBill.getAmount();

                    response.getTimeline().add(
                            new WalletForecastItem(
                                    "Pay " + matchingBill.getTitle(),
                                    balance,
                                    "PAYMENT"
                            )
                    );
                }
            }
        }

        return response;
    }
}