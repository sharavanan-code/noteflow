package com.noteflow.noteflow_backend.tasks.service;



import com.noteflow.noteflow_backend.tasks.entity.Task;

import com.noteflow.noteflow_backend.tasks.repository.TaskRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.util.List;

@Service

public class TaskServiceImpl
        implements TaskService {

    private final TaskRepository taskRepository;

    public TaskServiceImpl(
            TaskRepository taskRepository
    ) {

        this.taskRepository = taskRepository;

    }

    @Override

    public Task createTask(Task task) {

        task.setCreatedAt(
                LocalDateTime.now()
        );

        return taskRepository.save(task);

    }

    @Override

    public List<Task> getAllTasks() {

        return taskRepository.findAll();

    }

    @Override

    public Task getTaskById(Long id) {

        return taskRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Task not found"
                        ));

    }

    @Override

    public Task updateTask(
            Long id,
            Task updatedTask
    ) {

        Task task = getTaskById(id);

        task.setTitle(
                updatedTask.getTitle()
        );

        task.setDescription(
                updatedTask.getDescription()
        );

        task.setPriority(
                updatedTask.getPriority()
        );

        task.setStatus(
                updatedTask.getStatus()
        );

        task.setCompleted(
                updatedTask.getCompleted()
        );

        task.setDeadline(
                updatedTask.getDeadline()
        );

        return taskRepository.save(task);

    }

    @Override

    public void deleteTask(Long id) {

        taskRepository.deleteById(id);

    }

}