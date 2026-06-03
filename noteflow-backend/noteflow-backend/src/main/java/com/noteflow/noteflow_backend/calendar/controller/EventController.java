package com.noteflow.noteflow_backend.calendar.controller;

import com.noteflow.noteflow_backend.calendar.entity.Event;

import com.noteflow.noteflow_backend.calendar.service.EventService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/events")

@CrossOrigin("*")

public class EventController {

    private final EventService eventService;

    public EventController(
            EventService eventService
    ) {

        this.eventService =
                eventService;
    }

    /* ================= CREATE EVENT ================= */

    @PostMapping

    public Event createEvent(
            @RequestBody Event event
    ) {

        return eventService.createEvent(event);
    }

    /* ================= GET EVENTS ================= */

    @GetMapping

    public List<Event> getAllEvents() {

        return eventService.getAllEvents();
    }

    /* ================= DELETE EVENT ================= */

    @DeleteMapping("/{id}")

    public void deleteEvent(
            @PathVariable Long id
    ) {

        eventService.deleteEvent(id);
    }
}