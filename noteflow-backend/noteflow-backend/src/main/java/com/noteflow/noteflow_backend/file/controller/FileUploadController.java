package com.noteflow.noteflow_backend.file.controller;




import com.noteflow.noteflow_backend.file.service.FileUploadService;

import org.springframework.web.bind.annotation.*;

import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController

@RequestMapping("/api/files")

@CrossOrigin("*")

public class FileUploadController {

    private final FileUploadService
            fileUploadService;

    public FileUploadController(
            FileUploadService fileUploadService
    ) {

        this.fileUploadService =
                fileUploadService;
    }

    @PostMapping("/upload")

    public Map<String, String> uploadFile(

            @RequestParam("file")
            MultipartFile file
    ) {

        String fileName =
                fileUploadService
                        .uploadFile(file);

        return Map.of(

                "fileName", fileName,

                "url",

                "http://localhost:8080/uploads/"
                        + fileName
        );
    }
}