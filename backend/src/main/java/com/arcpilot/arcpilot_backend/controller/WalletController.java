package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.dto.WalletConnectRequest;
import com.arcpilot.arcpilot_backend.dto.WalletConnectResponse;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.service.WalletService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wallet")
@CrossOrigin(origins = "http://localhost:5173")
public class WalletController {

    private final WalletService walletService;

    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    @PostMapping("/connect")
    public WalletConnectResponse connectWallet(
            @Valid @RequestBody WalletConnectRequest request,
            Authentication authentication
    ) {

        User user = (User) authentication.getPrincipal();

        return walletService.connectWallet(
                user,
                request.getWalletAddress()
        );
    }

    @GetMapping("/balance")
    public WalletBalanceResponse getWalletBalance(
            Authentication authentication
    ) {

        User user = (User) authentication.getPrincipal();

        return walletService.getWalletBalance(user);
    }
}