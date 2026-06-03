package com.noteflow.noteflow_backend.notifications.controller;




import com.noteflow.noteflow_backend.notifications.entity.Notification;

import com.noteflow.noteflow_backend.notifications.repository.NotificationRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/notifications")

@CrossOrigin("*")

public class NotificationController {

    private final NotificationRepository
            notificationRepository;

    public NotificationController(
            NotificationRepository notificationRepository
    ) {

        this.notificationRepository =
                notificationRepository;
    }

    @GetMapping

    public List<Notification> getNotifications() {

        return notificationRepository.findAll();
    }
}