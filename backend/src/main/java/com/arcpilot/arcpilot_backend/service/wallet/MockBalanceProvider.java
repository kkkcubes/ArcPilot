package com.arcpilot.arcpilot_backend.service.wallet;

import org.springframework.stereotype.Service;

// @Service
public class MockBalanceProvider implements BalanceProvider {

    @Override
    public Double getUsdcBalance(String walletAddress) {

        return 500.0;

    }
}