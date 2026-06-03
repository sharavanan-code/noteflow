package com.noteflow.noteflow_backend.notes.service;






import com.noteflow.noteflow_backend.notes.entity.Note;

import com.noteflow.noteflow_backend.notes.repository.NoteRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

import java.util.List;

@Service

public class NoteServiceImpl
        implements NoteService {

    private final NoteRepository noteRepository;

    public NoteServiceImpl(
            NoteRepository noteRepository
    ) {

        this.noteRepository = noteRepository;

    }

    @Override

    public Note createNote(Note note) {

        note.setCreatedAt(
                LocalDateTime.now()
        );

        note.setUpdatedAt(
                LocalDateTime.now()
        );

        return noteRepository.save(note);

    }

    @Override

    public List<Note> getAllNotes() {

        return noteRepository.findAll();

    }

    @Override

    public Note getNoteById(Long id) {

        return noteRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Note not found"
                        ));

    }

    @Override
    public List<Note> searchNotes(
            String keyword
    ) {

        List<Note> titleResults =
                noteRepository
                        .findByTitleContainingIgnoreCase(
                                keyword
                        );

        List<Note> contentResults =
                noteRepository
                        .findByContentContainingIgnoreCase(
                                keyword
                        );

        titleResults.addAll(contentResults);

        return titleResults;
    }

    @Override

    public Note updateNote(
            Long id,
            Note updatedNote
    ) {

        Note note = getNoteById(id);

        note.setTitle(
                updatedNote.getTitle()
        );

        note.setContent(
                updatedNote.getContent()
        );

        note.setColor(
                updatedNote.getColor()
        );

        note.setUpdatedAt(
                LocalDateTime.now()
        );

        return noteRepository.save(note);

    }

    @Override

    public void deleteNote(Long id) {

        noteRepository.deleteById(id);

    }

}