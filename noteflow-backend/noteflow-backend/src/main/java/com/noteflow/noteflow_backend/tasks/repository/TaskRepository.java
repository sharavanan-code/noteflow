package com.noteflow.noteflow_backend.tasks.repository;





import com.noteflow.noteflow_backend.tasks.entity.Task;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository
        extends JpaRepository<Task, Long> {

    long countByCompleted(Boolean completed);

}