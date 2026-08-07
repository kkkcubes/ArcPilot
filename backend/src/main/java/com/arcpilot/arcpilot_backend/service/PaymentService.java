package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.PaymentEntity;
import com.arcpilot.arcpilot_backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(
            PaymentRepository paymentRepository
    ) {
        this.paymentRepository = paymentRepository;
    }

    public PaymentEntity save(
            PaymentEntity payment
    ) {
        return paymentRepository.save(payment);
    }

    public List<PaymentEntity> getAllPayments() {
        return paymentRepository.findAll();
    }

    public PaymentEntity getPaymentById(
            String id
    ) {
        return paymentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Payment not found"
                        ));
    }

    public List<PaymentEntity> getPaymentsByUser(
            String userId
    ) {
        return paymentRepository
                .findByUserIdOrderByCreatedAtDesc(userId);
    }

    public void deletePayment(
            String id
    ) {
        paymentRepository.deleteById(id);
    }
}