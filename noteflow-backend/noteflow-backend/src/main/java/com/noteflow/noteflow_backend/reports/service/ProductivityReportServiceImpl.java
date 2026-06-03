package com.noteflow.noteflow_backend.reports.service;




import com.noteflow.noteflow_backend.notes.repository.NoteRepository;

import com.noteflow.noteflow_backend.tasks.repository.TaskRepository;

import com.noteflow.noteflow_backend.focus.repository.FocusSessionRepository;

import com.noteflow.noteflow_backend.reports.dto.ProductivityReportDTO;

import org.springframework.stereotype.Service;

@Service
public class ProductivityReportServiceImpl
        implements ProductivityReportService {

    private final TaskRepository taskRepository;

    private final NoteRepository noteRepository;

    private final FocusSessionRepository focusRepository;

    public ProductivityReportServiceImpl(

            TaskRepository taskRepository,

            NoteRepository noteRepository,

            FocusSessionRepository focusRepository
    ) {

        this.taskRepository = taskRepository;

        this.noteRepository = noteRepository;

        this.focusRepository = focusRepository;
    }

    @Override
    public ProductivityReportDTO generateReport() {

        long completed =
                taskRepository.countByCompleted(true);

        long pending =
                taskRepository.countByCompleted(false);

        long notes =
                noteRepository.count();

        long focus =
                focusRepository.count();

        int productivity = 0;

        if (completed + pending > 0) {

            productivity = (int)

                    ((completed * 100)

                            /

                            (completed + pending));
        }

        String suggestion;

        if (productivity >= 80) {

            suggestion =
                    "Excellent productivity today!";
        }

        else if (productivity >= 50) {

            suggestion =
                    "Good progress. Keep improving.";
        }

        else {

            suggestion =
                    "Try focusing on fewer tasks tomorrow.";
        }

        return new ProductivityReportDTO(

                completed,

                pending,

                notes,

                focus,

                productivity,

                suggestion
        );
    }
}