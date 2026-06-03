package com.noteflow.noteflow_backend.dashboard.service;





import com.noteflow.noteflow_backend.dashboard.dto.DashboardStatsDTO;

import com.noteflow.noteflow_backend.notes.repository.NoteRepository;

import com.noteflow.noteflow_backend.tasks.repository.TaskRepository;

import com.noteflow.noteflow_backend.focus.repository.FocusSessionRepository;

import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl
        implements DashboardService {

    private final NoteRepository noteRepository;

    private final TaskRepository taskRepository;

    private final FocusSessionRepository focusRepository;

    public DashboardServiceImpl(
            NoteRepository noteRepository,
            TaskRepository taskRepository,
            FocusSessionRepository focusRepository
    ) {

        this.noteRepository = noteRepository;

        this.taskRepository = taskRepository;

        this.focusRepository = focusRepository;
    }

    @Override
    public DashboardStatsDTO getDashboardStats() {

        long notes =
                noteRepository.count();

        long tasks =
                taskRepository.count();

        long completed =
                taskRepository.countByCompleted(true);

        long pending =
                taskRepository.countByCompleted(false);

        long focusHours =
                focusRepository.count();

        int productivity = 0;

        if (tasks > 0) {

            productivity =
                    (int) ((completed * 100) / tasks);
        }

        return new DashboardStatsDTO(

                notes,

                tasks,

                completed,

                pending,

                focusHours,

                productivity
        );
    }
}