package com.noteflow.noteflow_backend.file.service;




import org.springframework.web.multipart.MultipartFile;

public interface FileUploadService {

    String uploadFile(MultipartFile file);
}