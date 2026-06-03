package com.noteflow.noteflow_backend.notifications.service;





import com.noteflow.noteflow_backend.notifications.entity.Notification;

import com.noteflow.noteflow_backend.tasks.entity.Task;

import com.noteflow.noteflow_backend.notifications.repository.NotificationRepository;

import com.noteflow.noteflow_backend.tasks.repository.TaskRepository;

import org.springframework.scheduling.annotation.Scheduled;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.util.List;

@Service
public class NotificationServiceImpl
        implements NotificationService {

    private final TaskRepository taskRepository;

    private final NotificationRepository notificationRepository;

    public NotificationServiceImpl(
            TaskRepository taskRepository,
            NotificationRepository notificationRepository
    ) {

        this.taskRepository = taskRepository;

        this.notificationRepository =
                notificationRepository;
    }

    @Override

    @Scheduled(fixedRate = 60000)

    public void checkDueTasks() {

        List<Task> tasks =
                taskRepository.findAll();

        for (Task task : tasks) {

            if (
                    task.getDueDate() != null &&

                            task.getDueDate()
                                    .isBefore(LocalDateTime.now())

                            && !task.getCompleted()
            ) {

                Notification notification =
                        new Notification();

                notification.setTitle(
                        "Task Deadline Passed"
                );

                notification.setMessage(

                        "Task '" +

                                task.getTitle()

                                +

                                "' is overdue."
                );

                notificationRepository.save(
                        notification
                );
            }
        }
    }
}