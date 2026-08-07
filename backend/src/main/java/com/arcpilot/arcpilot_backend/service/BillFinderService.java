package com.arcpilot.arcpilot_backend.service;

import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BillFinderService {

    public Bill findBill(List<Bill> bills, String billName) {


        if (billName == null || billName.isBlank()) {
            return null;
        }

        String searchTerm = billName.trim().toLowerCase();

        for (Bill bill : bills) {

            if (bill.getTitle() == null) {
                continue;
            }

            String title = bill.getTitle().trim().toLowerCase();

            if (title.contains(searchTerm)) {

                return bill;
            }
        }

        return null;
    }
}