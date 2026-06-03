package com.noteflow.noteflow_backend.tasks.controller;




import com.noteflow.noteflow_backend.tasks.entity.Task;

import com.noteflow.noteflow_backend.tasks.service.TaskService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/tasks")

@CrossOrigin("*")

public class TaskController {

    private final TaskService taskService;

    public TaskController(
            TaskService taskService
    ) {

        this.taskService = taskService;

    }

    @PostMapping

    public Task createTask(
            @RequestBody Task task
    ) {

        return taskService.createTask(task);

    }

    @GetMapping

    public List<Task> getAllTasks() {

        return taskService.getAllTasks();

    }

    @GetMapping("/{id}")

    public Task getTaskById(
            @PathVariable Long id
    ) {

        return taskService.getTaskById(id);

    }

    @PutMapping("/{id}")

    public Task updateTask(
            @PathVariable Long id,
            @RequestBody Task task
    ) {

        return taskService.updateTask(
                id,
                task
        );

    }

    @DeleteMapping("/{id}")

    public String deleteTask(
            @PathVariable Long id
    ) {

        taskService.deleteTask(id);

        return "Task deleted successfully";

    }

}
