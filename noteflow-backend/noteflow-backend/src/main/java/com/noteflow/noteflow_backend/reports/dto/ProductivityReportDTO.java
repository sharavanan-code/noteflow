package com.noteflow.noteflow_backend.reports.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor

public class ProductivityReportDTO {

    private long completedTasks;

    private long pendingTasks;

    private long totalNotes;

    private long focusSessions;

    private int productivityScore;

    private String aiSuggestion;
}