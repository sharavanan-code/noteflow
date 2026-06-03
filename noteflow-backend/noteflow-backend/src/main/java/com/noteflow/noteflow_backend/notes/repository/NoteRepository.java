package com.noteflow.noteflow_backend.notes.repository;



import com.noteflow.noteflow_backend.notes.entity.Note;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NoteRepository
        extends JpaRepository<Note, Long> {

    List<Note> findByTitleContainingIgnoreCase(
            String keyword
    );

    List<Note> findByContentContainingIgnoreCase(
            String keyword
    );
}