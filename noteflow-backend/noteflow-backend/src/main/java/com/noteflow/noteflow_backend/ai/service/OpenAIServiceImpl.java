package com.noteflow.noteflow_backend.ai.service;

import org.springframework.http.MediaType;

import org.springframework.stereotype.Service;

import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class OpenAIServiceImpl
        implements OpenAIService {

    private final WebClient webClient;

    public OpenAIServiceImpl(WebClient webClient) {

        this.webClient = webClient;
    }

    @Override
    public String askAI(String prompt) {

        Map<String, Object> requestBody =
                Map.of(

                        "model", "phi3",

                        "prompt", prompt,

                        "stream", false
                );

        try {

            Map response = webClient.post()

                    .uri("http://localhost:11434/api/generate")

                    .contentType(MediaType.APPLICATION_JSON)

                    .bodyValue(requestBody)

                    .retrieve()

                    .bodyToMono(Map.class)

                    .block();

            return response.get("response").toString();

        } catch (Exception e) {

            e.printStackTrace();

            return "ERROR: " + e.getMessage();
        }
    }
}