package com.noteflow.noteflow_backend.calendar.repository;

import com.noteflow.noteflow_backend.calendar.entity.Event;

import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository
        extends JpaRepository<Event, Long> {
}