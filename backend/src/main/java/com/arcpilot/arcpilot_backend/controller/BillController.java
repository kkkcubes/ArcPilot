package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.entity.Bill;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.service.BillService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "http://localhost:5173")
public class BillController {

    private final BillService billService;

    public BillController(BillService billService) {
        this.billService = billService;
    }

    @GetMapping
public List<Bill> getAllBills(Authentication authentication) {

    User user = (User) authentication.getPrincipal();

    return billService.getAllBills(user);
}

    @GetMapping("/history")
public List<Bill> getPaymentHistory(Authentication authentication) {

    User user = (User) authentication.getPrincipal();

    return billService.getPaymentHistory(user);
}

    @GetMapping("/me")
    public String currentUser(Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return user.getEmail();
    }

    @GetMapping("/{id}")
public Bill getBill(
        @PathVariable String id,
        Authentication authentication
) {

    User user = (User) authentication.getPrincipal();

    return billService.getBillById(id, user);
}

    @PostMapping
public Bill createBill(@Valid @RequestBody Bill bill) {
    return billService.createBill(bill);
}

    @PutMapping("/{id}")
public Bill updateBill(
        @PathVariable String id,
        @Valid @RequestBody Bill bill,
        Authentication authentication
) {

    User user = (User) authentication.getPrincipal();

    return billService.updateBill(id, bill, user);
}

    @DeleteMapping("/{id}")
public boolean deleteBill(
        @PathVariable String id,
        Authentication authentication
) {

    User user = (User) authentication.getPrincipal();

    return billService.deleteBill(id, user);
}
}