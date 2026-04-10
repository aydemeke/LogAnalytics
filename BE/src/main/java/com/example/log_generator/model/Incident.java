package com.example.log_generator.model;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Incident {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 2000)
    private String description;

    private String severity; // LOW | MEDIUM | HIGH | CRITICAL

    private String status; // OPEN | INVESTIGATING | RESOLVED

    private String fingerprint;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}