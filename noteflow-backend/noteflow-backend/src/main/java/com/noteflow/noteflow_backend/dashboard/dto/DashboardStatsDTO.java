package com.noteflow.noteflow_backend.dashboard.dto;





import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardStatsDTO {

    private long notes;

    private long tasks;

    private long completedTasks;

    private long pendingTasks;

    private long focusHours;

    private int productivity;
}