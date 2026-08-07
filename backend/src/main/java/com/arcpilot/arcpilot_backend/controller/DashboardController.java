package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.dto.DashboardResponse;
import com.arcpilot.arcpilot_backend.entity.User;
import com.arcpilot.arcpilot_backend.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResponse getDashboard(Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return dashboardService.getDashboard(user);
    }
}