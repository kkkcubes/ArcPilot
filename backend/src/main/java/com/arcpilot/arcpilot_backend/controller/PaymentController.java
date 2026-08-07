package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.dto.ExecutePaymentRequest;
import com.arcpilot.arcpilot_backend.dto.SendPaymentResponse;
import com.arcpilot.arcpilot_backend.entity.PaymentEntity;
import com.arcpilot.arcpilot_backend.service.PaymentService;
import com.arcpilot.arcpilot_backend.service.blockchain.PaymentExecutionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    private final PaymentService paymentService;
    private final PaymentExecutionService paymentExecutionService;

    public PaymentController(
            PaymentService paymentService,
            PaymentExecutionService paymentExecutionService
    ) {
        this.paymentService = paymentService;
        this.paymentExecutionService = paymentExecutionService;
    }

    @GetMapping
    public List<PaymentEntity> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public PaymentEntity getPayment(
            @PathVariable String id
    ) {
        return paymentService.getPaymentById(id);
    }

    @PostMapping
    public PaymentEntity createPayment(
            @RequestBody PaymentEntity payment
    ) {
        return paymentService.save(payment);
    }

    @PostMapping("/send")
    public SendPaymentResponse sendPayment(
            @RequestBody ExecutePaymentRequest request
    ) {
        return paymentExecutionService.executePayment(request);
    }

    @DeleteMapping("/{id}")
    public void deletePayment(
            @PathVariable String id
    ) {
        paymentService.deletePayment(id);
    }
}