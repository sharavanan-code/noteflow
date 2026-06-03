package com.noteflow.noteflow_backend.reports.controller;





import com.noteflow.noteflow_backend.reports.dto.ProductivityReportDTO;

import com.noteflow.noteflow_backend.reports.service.ProductivityReportService;

import org.springframework.web.bind.annotation.*;

@RestController

@RequestMapping("/api/reports")

@CrossOrigin("*")

public class ProductivityReportController {

    private final ProductivityReportService
            productivityReportService;

    public ProductivityReportController(

            ProductivityReportService productivityReportService
    ) {

        this.productivityReportService =
                productivityReportService;
    }

    @GetMapping("/daily")

    public ProductivityReportDTO getDailyReport() {

        return productivityReportService
                .generateReport();
    }
}