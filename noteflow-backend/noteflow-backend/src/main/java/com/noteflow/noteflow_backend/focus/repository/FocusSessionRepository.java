package com.noteflow.noteflow_backend.focus.repository;





import com.noteflow.noteflow_backend.focus.entity.FocusSession;

import org.springframework.data.jpa.repository.JpaRepository;

public interface FocusSessionRepository
        extends JpaRepository<FocusSession, Long> {
}