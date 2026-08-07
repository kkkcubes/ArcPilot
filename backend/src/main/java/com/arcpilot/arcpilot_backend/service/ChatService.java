package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.chat.ChatAction;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.repository.BillRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.arcpilot.arcpilot_backend.service.blockchain.PaymentExecutionService;
import com.arcpilot.arcpilot_backend.entity.PaymentEntity;
import com.arcpilot.arcpilot_backend.dto.ExecutePaymentRequest;
import com.arcpilot.arcpilot_backend.dto.SendPaymentResponse;


import java.util.List;

@Service
public class ChatService {

    private final BillRepository billRepository;
    private final RecommendationService recommendationService;
    private final WalletService walletService;
    private final ChatPromptBuilderService chatPromptBuilderService;
    private final IntentPromptBuilderService intentPromptBuilderService;
    private final ChatActionParserService chatActionParserService;
    private final BillFormatterService billFormatterService;
    private final RecommendationFormatterService recommendationFormatterService;
    private final BillFinderService billFinderService;
    private final PendingPaymentService pendingPaymentService;
private final GroqService groqService;
private final PaymentExecutionService paymentExecutionService;
private final PaymentService paymentService;
private final PaymentFormatterService paymentFormatterService;

    public ChatService(
        BillRepository billRepository,
        RecommendationService recommendationService,
        WalletService walletService,
        ChatPromptBuilderService chatPromptBuilderService,
        IntentPromptBuilderService intentPromptBuilderService,
        ChatActionParserService chatActionParserService,
        BillFormatterService billFormatterService,
        RecommendationFormatterService recommendationFormatterService,
BillFinderService billFinderService,
PendingPaymentService pendingPaymentService,
GroqService groqService,
PaymentExecutionService paymentExecutionService,
PaymentService paymentService,
PaymentFormatterService paymentFormatterService
) {
        this.billRepository = billRepository;
        this.recommendationService = recommendationService;
        this.walletService = walletService;
        this.chatPromptBuilderService = chatPromptBuilderService;
        this.intentPromptBuilderService = intentPromptBuilderService;
        this.chatActionParserService = chatActionParserService;
        this.billFormatterService = billFormatterService;
        this.recommendationFormatterService = recommendationFormatterService;
this.billFinderService = billFinderService;
this.pendingPaymentService = pendingPaymentService;
this.groqService = groqService;
this.paymentExecutionService = paymentExecutionService;
this.paymentService = paymentService;
this.paymentFormatterService = paymentFormatterService;
    }

    public String chat(String userMessage) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User user = (User) authentication.getPrincipal();

        // Load user data once
        var wallet = walletService.getWalletBalance(user);

        List<Bill> bills =
                billRepository.findByUserId(user.getId());

        List<RecommendationEntity> recommendations =
                recommendationService.getRecommendationsByUser(
                        user.getId()
                );

                List<PaymentEntity> payments =
        paymentService.getPaymentsByUser(
                user.getId()
        );

        // Detect intent
        String intentPrompt =
                intentPromptBuilderService.buildPrompt(userMessage);

        String intentResponse =
                groqService.detectIntent(intentPrompt);

        ChatAction chatAction =
                chatActionParserService.parse(intentResponse);

        switch (chatAction.getIntent()) {

            case SHOW_BILLS:
                return billFormatterService.format(bills);

            case SHOW_BALANCE:
    return """
            Wallet Balance

            Address : %s
            Balance : %.2f %s
            """.formatted(
            wallet.getWalletAddress(),
            wallet.getBalance(),
            wallet.getCurrency()
    );

    case ANALYZE_BILLS:

    recommendationService.generateRecommendations(
            user,
            wallet,
            bills
    );

    return """
            ✅ Analysis Complete

            Your bills have been analyzed.

            AI recommendations have been generated.

            You can now say:

            Show recommendations
            """;

            case PAY_BILL:

    Bill bill = billFinderService.findBill(
            bills,
            chatAction.getBill()
    );

    if (bill == null) {
        return """
                I couldn't find that bill.

                Please try again using the bill name.

                Example:
                Pay my Internet bill
                """;
    }

    pendingPaymentService.savePendingBill(
        user.getId(),
        bill
);

    return """
            I found your bill.

            Bill      : %s
            Amount    : %.2f
            Priority  : %s
            Due Date  : %s

            Would you like me to proceed with the payment?

            Reply with:
            "Approve payment"
            """.formatted(
            bill.getTitle(),
            bill.getAmount(),
            bill.getPriority(),
            bill.getDueDate()
    );

    case SHOW_PAYMENT_HISTORY:
    return paymentFormatterService.format(payments);

            case SHOW_RECOMMENDATIONS:
    return recommendationFormatterService.format(recommendations);

case APPROVE_PAYMENT:

    Bill pendingBill = pendingPaymentService.getPendingBill(
            user.getId()
    );

    if (pendingBill == null) {

        return """
                There is no pending payment.

                Please select a bill first.

                Example:
                Pay my Internet bill
                """;
    }

    if ("PAID".equalsIgnoreCase(pendingBill.getStatus())) {

    pendingPaymentService.clearPendingBill(user.getId());

    return """
            This bill has already been paid.

            Bill   : %s
            Status : %s

            No further payment is required.
            """.formatted(
            pendingBill.getTitle(),
            pendingBill.getStatus()
    );
}

    ExecutePaymentRequest request = new ExecutePaymentRequest();

request.setUserId(user.getId());
request.setBillTitle(pendingBill.getTitle());
request.setAmount(pendingBill.getAmount());
request.setRecipientWallet(pendingBill.getRecipientWallet());

SendPaymentResponse paymentResponse =
        paymentExecutionService.executePayment(request);

pendingBill.setStatus("PAID");

billRepository.save(pendingBill);

String txHash = paymentResponse.getTxHash();
String explorerUrl = paymentResponse.getExplorerUrl();

return """
        ✅ Payment Successful

        Bill      : %s
        Amount    : %.2f USDC
        Network   : Arc

        Transaction:
        %s

        Explorer:
        %s
        """.formatted(
        pendingBill.getTitle(),
        pendingBill.getAmount(),
        txHash,
        explorerUrl
);

case APPROVE_RECOMMENDATION:

    if (chatAction.getBill() == null || chatAction.getBill().isBlank()) {

        return """
                Please specify which recommendation to approve.

                Example:
                Approve Internet recommendation
                """;
    }

    RecommendationEntity recommendation =
            recommendationService.approveRecommendation(
                    user.getId(),
                    chatAction.getBill()
            );

    Bill recommendedBill = billFinderService.findBill(
            bills,
            recommendation.getBill()
    );

    if (recommendedBill == null) {

        return """
                Recommendation approved.

                However, I couldn't locate the corresponding bill.
                """;
    }

    pendingPaymentService.savePendingBill(
            user.getId(),
            recommendedBill
    );

    return """
            ✅ Recommendation Approved

            Bill      : %s
            Action    : %s
            Reason    : %s

            The payment is now ready.

            Reply with:

            Approve payment

            to execute the USDC transfer.
            """.formatted(
            recommendation.getBill(),
            recommendation.getAction(),
            recommendation.getReason()
    );

case DELETE_RECOMMENDATION:

    if (chatAction.getBill() == null || chatAction.getBill().isBlank()) {

        return """
                Please specify which recommendation to delete.

                Example:
                Delete Internet recommendation
                """;
    }

    recommendationService.deleteRecommendation(
            user.getId(),
            chatAction.getBill()
    );

    return """
            ✅ Recommendation Deleted

            Bill : %s

            The recommendation has been removed.
            """.formatted(
            chatAction.getBill()
    );

            case CHAT:
            default:
                break;
        }

        // Existing AI Chat Flow
        String prompt = chatPromptBuilderService.buildPrompt(
                wallet,
                bills,
                recommendations,
                userMessage
        );

        return groqService.chat(prompt);
    }
}