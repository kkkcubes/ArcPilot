package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.dto.WalletConnectResponse;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.repository.UserRepository;
import com.arcpilot.arcpilot_backend.service.wallet.BalanceProvider;
import org.springframework.stereotype.Service;

@Service
public class WalletService {

    private final UserRepository userRepository;
    private final BalanceProvider balanceProvider;

    public WalletService(
            UserRepository userRepository,
            BalanceProvider balanceProvider
    ) {
        this.userRepository = userRepository;
        this.balanceProvider = balanceProvider;
    }

    /**
     * Connect a wallet to the logged-in user.
     */
    public WalletConnectResponse connectWallet(
            User user,
            String walletAddress
    ) {

        user.setWalletAddress(walletAddress);

        userRepository.save(user);

        return new WalletConnectResponse(
                walletAddress,
                true
        );
    }

    /**
     * Returns the user's wallet balance.
     */
    public WalletBalanceResponse getWalletBalance(
            User user
    ) {

        Double balance = balanceProvider.getUsdcBalance(
                user.getWalletAddress()
        );

        return new WalletBalanceResponse(
                user.getWalletAddress(),
                balance,
                "USDC"
        );
    }
}