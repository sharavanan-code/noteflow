package com.noteflow.noteflow_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class NoteflowBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(NoteflowBackendApplication.class, args);
	}

}
