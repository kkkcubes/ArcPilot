package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.DashboardResponse;
import com.arcpilot.arcpilot_backend.dto.WalletBalanceResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.repository.BillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final BillRepository billRepository;
    private final WalletService walletService;

    public DashboardService(
            BillRepository billRepository,
            WalletService walletService
    ) {
        this.billRepository = billRepository;
        this.walletService = walletService;
    }

    public DashboardResponse getDashboard(User user) {

        List<Bill> bills = billRepository.findByUserId(user.getId());

        long totalBills = bills.size();

        long pendingBills = bills.stream()
                .filter(bill -> "Pending".equalsIgnoreCase(bill.getStatus()))
                .count();

        long paidBills = bills.stream()
                .filter(bill -> "Paid".equalsIgnoreCase(bill.getStatus()))
                .count();

        double totalPendingAmount = bills.stream()
                .filter(bill -> "Pending".equalsIgnoreCase(bill.getStatus()))
                .mapToDouble(Bill::getAmount)
                .sum();

        double totalPaidAmount = bills.stream()
                .filter(bill -> "Paid".equalsIgnoreCase(bill.getStatus()))
                .mapToDouble(Bill::getAmount)
                .sum();

       // No wallet connected
if (user.getWalletAddress() == null ||
    user.getWalletAddress().isBlank()) {

    return new DashboardResponse(
            totalBills,
            pendingBills,
            paidBills,
            totalPendingAmount,
            totalPaidAmount,

            0.0,               // Wallet Balance
            0.0,               // Reserve
            "Waiting",         // AI Status
            "Not Connected"    // Network
    );
}

// Wallet connected
WalletBalanceResponse wallet =
        walletService.getWalletBalance(user);

return new DashboardResponse(
        totalBills,
        pendingBills,
        paidBills,
        totalPendingAmount,
        totalPaidAmount,

        wallet.getBalance(),
        100.0,               // Temporary reserve
        "Running",
        "Arc Testnet"
);
    }
}