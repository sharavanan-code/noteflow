package com.noteflow.noteflow_backend.notes.entity;





import   com.noteflow.noteflow_backend.entity.User;

import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDateTime;

@Entity

@Table(name = "notes")

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor

@Builder

public class Note {

    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String title;

    @Lob

    @Column(columnDefinition = "LONGTEXT")

    private String content;

    private String color;


    private String category;

    private String tags;

    private String imageUrl;

    private Boolean pinned;

    private Boolean archived;




    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @ManyToOne

    @JoinColumn(name = "user_id")

    private User user;

}