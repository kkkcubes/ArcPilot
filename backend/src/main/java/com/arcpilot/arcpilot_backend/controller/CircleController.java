package com.arcpilot.arcpilot_backend.controller;

import com.arcpilot.arcpilot_backend.service.circle.CircleService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/circle")
public class CircleController {

    private final CircleService circleService;

    public CircleController(CircleService circleService) {
        this.circleService = circleService;
    }

    @GetMapping("/status")
    public String status() {
        return "Circle Service Configured";
    }
}