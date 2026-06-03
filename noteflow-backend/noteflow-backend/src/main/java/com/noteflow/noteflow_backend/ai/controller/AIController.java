package com.noteflow.noteflow_backend.ai.controller;

import com.noteflow.noteflow_backend.ai.dto.AIRequestDTO;
import com.noteflow.noteflow_backend.ai.dto.AIResponseDTO;
import com.noteflow.noteflow_backend.ai.service.OpenAIService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")

public class AIController {

    private final OpenAIService openAIService;

    public AIController(OpenAIService openAIService) {

        this.openAIService = openAIService;
    }

    @PostMapping("/ask")
    public AIResponseDTO askAI(
            @RequestBody AIRequestDTO request
    ) {

        String response =
                openAIService.askAI(
                        request.getPrompt()
                );

        return new AIResponseDTO(response);
    }
}