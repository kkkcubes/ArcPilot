package com.arcpilot.arcpilot_backend.service.blockchain;

import com.arcpilot.arcpilot_backend.dto.ExecutePaymentRequest;
import com.arcpilot.arcpilot_backend.dto.SendPaymentRequest;
import com.arcpilot.arcpilot_backend.dto.SendPaymentResponse;
import com.arcpilot.arcpilot_backend.entity.PaymentEntity;
import com.arcpilot.arcpilot_backend.service.AppKitService;
import com.arcpilot.arcpilot_backend.service.PaymentService;
import org.springframework.stereotype.Service;
import com.arcpilot.arcpilot_backend.dto.PaymentResult;

@Service
public class PaymentExecutionService {

    private final AppKitService appKitService;
    private final PaymentService paymentService;

    public PaymentExecutionService(
            AppKitService appKitService,
            PaymentService paymentService
    ) {
        this.appKitService = appKitService;
        this.paymentService = paymentService;
    }

    /**
     * Existing payment execution method.
     * Keep this unchanged because existing callers still use it.
     */
    public SendPaymentResponse executePayment(
            String walletAddress,
            Double amount
    ) {

        SendPaymentRequest request = new SendPaymentRequest();
        request.setTo(walletAddress);
        request.setAmount(String.valueOf(amount));

        SendPaymentResponse response =
                appKitService.sendPayment(request);

        if (response == null) {
            throw new RuntimeException("Payment service returned null.");
        }

        if (response.getError() != null &&
                !response.getError().isBlank()) {
            throw new RuntimeException(response.getError());
        }

        return response;
    }

    /**
     * New payment execution method.
     * Executes blockchain payment and saves it to the database.
     */
    public SendPaymentResponse executePayment(
        ExecutePaymentRequest request
) {

        SendPaymentResponse response = executePayment(
                request.getRecipientWallet(),
                request.getAmount()
        );

        PaymentEntity payment = new PaymentEntity();

        payment.setUserId(request.getUserId());
        payment.setBillTitle(request.getBillTitle());
        payment.setAmount(request.getAmount());
        payment.setRecipientWallet(
                request.getRecipientWallet()
        );

        payment.setTxHash(
                response.getTxHash()
        );

        payment.setExplorerUrl(
                response.getExplorerUrl()
        );

        payment.setStatus(
                response.getState().toUpperCase()
        );

        paymentService.save(payment);

        return response;
    }

    public PaymentResult executePaymentWithResult(
        ExecutePaymentRequest request
) {

    SendPaymentResponse response = executePayment(request);

    PaymentResult result = new PaymentResult();

    result.setBillTitle(request.getBillTitle());
    result.setAmount(request.getAmount());
    result.setRecipientWallet(
        request.getRecipientWallet()
);

    result.setTxHash(response.getTxHash());
    result.setExplorerUrl(response.getExplorerUrl());
    result.setState(response.getState());

    return result;
}
}