package com.noteflow.noteflow_backend.notes.service;





import com.noteflow.noteflow_backend.notes.entity.Note;

import java.util.List;

public interface NoteService {

    Note createNote(Note note);

    List<Note> getAllNotes();

    Note getNoteById(Long id);

    Note updateNote(Long id, Note note);

    List<Note> searchNotes(String keyword);

    void deleteNote(Long id);

}