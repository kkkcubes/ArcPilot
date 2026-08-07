package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class PendingPaymentService {

    private final Map<String, Bill> pendingPayments = new ConcurrentHashMap<>();

    public void savePendingBill(String userId, Bill bill) {
        pendingPayments.put(userId, bill);
    }

    public Bill getPendingBill(String userId) {
        return pendingPayments.get(userId);
    }

    public void clearPendingBill(String userId) {
        pendingPayments.remove(userId);
    }
}