package com.example.log_generator.service;

import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class TraceIdGenerator {

    public String generate() {
        return UUID.randomUUID().toString();
    }
}
