package com.noteflow.noteflow_backend.focus.entity;



import   com.noteflow.noteflow_backend.entity.User;
import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDateTime;

@Entity

@Table(name = "focus_sessions")

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor

@Builder

public class FocusSession {

    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String sessionName;

    private Integer duration;

    private Boolean completed;

    private LocalDateTime startedAt;

    private LocalDateTime endedAt;

    @ManyToOne

    @JoinColumn(name = "user_id")

    private User user;

}