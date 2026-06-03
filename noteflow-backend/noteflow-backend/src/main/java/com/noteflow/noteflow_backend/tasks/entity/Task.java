package com.noteflow.noteflow_backend.tasks.entity;


import java.time.LocalDateTime;

import   com.noteflow.noteflow_backend.entity.User;



import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDateTime;

@Entity

@Table(name = "tasks")

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor

@Builder

public class Task {

    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String title;

    private LocalDateTime dueDate;

    @Column(columnDefinition = "TEXT")

    private String description;

    private String priority;

    private String status;

    private Boolean completed;

    private LocalDateTime deadline;

    private LocalDateTime createdAt;

    @ManyToOne

    @JoinColumn(name = "user_id")

    private User user;

}