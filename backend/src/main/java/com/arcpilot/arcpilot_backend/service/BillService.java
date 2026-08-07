package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.dto.DashboardResponse;
import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.repository.BillRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.arcpilot.arcpilot_backend.exception.ResourceNotFoundException;

import java.util.List;

@Service
public class BillService {

    private final BillRepository billRepository;

    public BillService(BillRepository billRepository) {
        this.billRepository = billRepository;
    }

    public List<Bill> getAllBills(User user) {
    return billRepository.findByUserId(user.getId());
}

    public List<Bill> getPaymentHistory(User user) {

    return billRepository.findByUserIdAndStatusOrderByDueDateDesc(
            user.getId(),
            "Paid"
    );
}

    public Bill getBillById(String id, User user) {

    return billRepository
            .findByIdAndUserId(id, user.getId())
            .orElseThrow(() ->
                    new ResourceNotFoundException("Bill not found")
            );
}

    public Bill createBill(Bill bill) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        User user = (User) authentication.getPrincipal();

        bill.setUserId(user.getId());

        return billRepository.save(bill);
    }

    public Bill updateBill(String id, Bill updatedBill, User user) {

    Bill existingBill = billRepository
            .findByIdAndUserId(id, user.getId())
            .orElse(null);

    if (existingBill == null) {
    throw new ResourceNotFoundException("Bill not found");
}

    existingBill.setTitle(updatedBill.getTitle());
existingBill.setAmount(updatedBill.getAmount());
existingBill.setRecipientWallet(updatedBill.getRecipientWallet());
existingBill.setDueDate(updatedBill.getDueDate());
existingBill.setPriority(updatedBill.getPriority());
existingBill.setStatus(updatedBill.getStatus());
existingBill.setCategory(updatedBill.getCategory());
existingBill.setRecurring(updatedBill.getRecurring());

    return billRepository.save(existingBill);
}

    public boolean deleteBill(String id, User user) {

    Bill existingBill = billRepository
            .findByIdAndUserId(id, user.getId())
            .orElse(null);

    if (existingBill == null) {
    throw new ResourceNotFoundException("Bill not found");
}

    billRepository.delete(existingBill);
    return true;
}
public DashboardResponse getDashboard(User user) {

    long totalBills = billRepository.countByUserId(user.getId());

    long paidBills = billRepository.countByUserIdAndStatus(
            user.getId(),
            "Paid"
    );

    long pendingBills = billRepository.countByUserIdAndStatus(
            user.getId(),
            "Pending"
    );

    double totalPaidAmount = billRepository
            .findByUserIdAndStatus(user.getId(), "Paid")
            .stream()
            .mapToDouble(Bill::getAmount)
            .sum();

    double totalPendingAmount = billRepository
            .findByUserIdAndStatus(user.getId(), "Pending")
            .stream()
            .mapToDouble(Bill::getAmount)
            .sum();

    DashboardResponse response = new DashboardResponse();

    response.setTotalBills(totalBills);
    response.setPaidBills(paidBills);
    response.setPendingBills(pendingBills);
    response.setTotalPaidAmount(totalPaidAmount);
    response.setTotalPendingAmount(totalPendingAmount);

    // Temporary placeholder values
    response.setWalletBalance(0.0);
    response.setReserveBalance(0.0);
    response.setAiStatus("ONLINE");
    response.setNetwork("LOCAL");

    return response;
}

}