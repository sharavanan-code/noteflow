package com.noteflow.noteflow_backend.reports.service;

import com.noteflow.noteflow_backend.reports.dto.ProductivityReportDTO;

public interface ProductivityReportService {

    ProductivityReportDTO generateReport();
}