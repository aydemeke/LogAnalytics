package com.example.log_generator.common;

import com.example.log_generator.service.LogGeneratorService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class StartupRunner implements CommandLineRunner {

    private final LogGeneratorService logGenerator;

    @Override
    public void run(String... args) {
        logGenerator.generateInitialLogs(100);
    }
}