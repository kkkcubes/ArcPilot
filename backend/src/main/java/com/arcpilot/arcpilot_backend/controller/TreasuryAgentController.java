package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.dto.agent.AnalyzeRequest;
import com.arcpilot.arcpilot_backend.dto.recommendation.Recommendation;
import com.arcpilot.arcpilot_backend.service.ai.TreasuryAgentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agent")
public class TreasuryAgentController {

    private final TreasuryAgentService treasuryAgentService;

    public TreasuryAgentController(
            TreasuryAgentService treasuryAgentService
    ) {
        this.treasuryAgentService = treasuryAgentService;
    }

    @PostMapping("/analyze")
    public List<Recommendation> analyze(
            @RequestBody AnalyzeRequest request
    ) {

        return treasuryAgentService.analyzeTreasury(
                request.getBalance(),
                request.getReserve(),
                request.getBills(),
                request.getExpectedIncome()
        );
    }
}