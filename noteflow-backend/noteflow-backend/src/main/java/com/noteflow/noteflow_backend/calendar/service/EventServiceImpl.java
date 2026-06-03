package com.noteflow.noteflow_backend.calendar.service;

import com.noteflow.noteflow_backend.calendar.entity.Event;

import com.noteflow.noteflow_backend.calendar.repository.EventRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service

public class EventServiceImpl
        implements EventService {

    private final EventRepository eventRepository;

    public EventServiceImpl(
            EventRepository eventRepository
    ) {

        this.eventRepository =
                eventRepository;
    }

    @Override
    public Event createEvent(Event event) {

        return eventRepository.save(event);
    }

    @Override
    public List<Event> getAllEvents() {

        return eventRepository.findAll();
    }

    @Override
    public void deleteEvent(Long id) {

        eventRepository.deleteById(id);
    }
}