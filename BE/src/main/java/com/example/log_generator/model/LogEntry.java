package com.example.log_generator.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
public class LogEntry {

    @Id @GeneratedValue
    private Long id;

    private LocalDateTime timestamp;
    private String level;
    private String service;
    private String message;
    private String traceId;
}
