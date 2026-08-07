package com.arcpilot.arcpilot_backend.service.wallet;

public interface BalanceProvider {

    Double getUsdcBalance(String walletAddress);

}