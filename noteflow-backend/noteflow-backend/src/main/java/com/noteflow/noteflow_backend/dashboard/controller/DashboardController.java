package com.noteflow.noteflow_backend.dashboard.controller;





import com.noteflow.noteflow_backend.dashboard.dto.DashboardStatsDTO;

import com.noteflow.noteflow_backend.dashboard.service.DashboardService;

import org.springframework.web.bind.annotation.*;

@RestController

@RequestMapping("/api/dashboard")

@CrossOrigin("*")

public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(
            DashboardService dashboardService
    ) {

        this.dashboardService = dashboardService;
    }

    @GetMapping("/stats")

    public DashboardStatsDTO getStats() {

        return dashboardService.getDashboardStats();
    }
}