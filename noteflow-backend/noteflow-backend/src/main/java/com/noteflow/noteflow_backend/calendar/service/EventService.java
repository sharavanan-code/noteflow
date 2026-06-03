package com.noteflow.noteflow_backend.calendar.service;

import com.noteflow.noteflow_backend.calendar.entity.Event;

import java.util.List;

public interface EventService {

    Event createEvent(Event event);

    List<Event> getAllEvents();

    void deleteEvent(Long id);
}