package com.arcpilot.arcpilot_backend.repository;

import com.arcpilot.arcpilot_backend.entity.RecommendationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;
import java.util.Optional;

@Repository
public interface RecommendationRepository
        extends JpaRepository<RecommendationEntity, String> {

    List<RecommendationEntity> findByUserId(String userId);

    List<RecommendationEntity> findByUserIdOrderByCreatedAtDesc(String userId);

    List<RecommendationEntity> findByUserIdAndStatus(
            String userId,
            String status
    );

    Optional<RecommendationEntity> findFirstByUserIdAndBillIgnoreCaseAndStatus(
            String userId,
            String bill,
            String status
    );

    Optional<RecommendationEntity> findFirstByUserIdAndBillIgnoreCase(
        String userId,
        String bill
);

    @Modifying
void deleteByUserIdAndStatus(
        String userId,
        String status
);
}