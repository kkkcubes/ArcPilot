package com.arcpilot.arcpilot_backend.repository;

import com.arcpilot.arcpilot_backend.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BillRepository extends JpaRepository<Bill, String> {

    List<Bill> findByStatusOrderByDueDateDesc(String status);

    List<Bill> findByUserId(String userId);

    Optional<Bill> findByIdAndUserId(String id, String userId);

    List<Bill> findByUserIdAndStatusOrderByDueDateDesc(
            String userId,
            String status
    );

    // Dashboard methods
    long countByUserId(String userId);

    long countByUserIdAndStatus(String userId, String status);

    List<Bill> findByUserIdAndStatus(String userId, String status);
}