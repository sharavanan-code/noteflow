package com.noteflow.noteflow_backend.notes.controller;





import com.noteflow.noteflow_backend.notes.entity.Note;

import com.noteflow.noteflow_backend.notes.service.NoteService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/notes")

@CrossOrigin("*")

public class NoteController {

    private final NoteService noteService;

    public NoteController(
            NoteService noteService
    ) {

        this.noteService = noteService;

    }

    @PostMapping

    public Note createNote(
            @RequestBody Note note
    ) {

        return noteService.createNote(note);

    }

    @GetMapping

    public List<Note> getAllNotes() {

        return noteService.getAllNotes();

    }


    @GetMapping("/search")

    public List<Note> searchNotes(
            @RequestParam String keyword
    ) {

        return noteService.searchNotes(
                keyword
        );
    }

    @GetMapping("/{id}")

    public Note getNoteById(
            @PathVariable Long id
    ) {

        return noteService.getNoteById(id);

    }

    @PutMapping("/{id}")

    public Note updateNote(
            @PathVariable Long id,
            @RequestBody Note note
    ) {

        return noteService.updateNote(
                id,
                note
        );

    }

    @DeleteMapping("/{id}")

    public String deleteNote(
            @PathVariable Long id
    ) {

        noteService.deleteNote(id);

        return "Note deleted successfully";

    }

}