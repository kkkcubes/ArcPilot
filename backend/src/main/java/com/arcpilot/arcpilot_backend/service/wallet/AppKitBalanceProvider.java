package com.arcpilot.arcpilot_backend.service.wallet;

import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class AppKitBalanceProvider implements BalanceProvider {

    private final RestClient restClient;

    public AppKitBalanceProvider(
            @Value("${appkit.base-url:http://localhost:4000}") String appKitBaseUrl) {

        this.restClient = RestClient.builder()
                .baseUrl(appKitBaseUrl)
                .build();
    }

    @Override
    public Double getUsdcBalance(String walletAddress) {

        WalletBalanceResponse response = restClient.get()
                .uri("/balance")
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .body(WalletBalanceResponse.class);

        if (response == null) {
            return 0.0;
        }

        return response.getBalance();
    }
}