package com.example.log_generator.service;

import com.example.log_generator.model.LogEntry;
import com.example.log_generator.repository.LogEntryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@EnableScheduling
public class IncidentAnalyzerScheduler {

    private final IncidentService incidentService;
    private final LogEntryRepository logRepository;

    @Scheduled(fixedDelay = 10000) // כל 10 שניות
    public void analyzeLogsPeriodically() throws Exception {

        List<LogEntry> logs =
                logRepository.findTop500ByOrderByTimestampDesc();

        if (logs.isEmpty()) {
            return;
        }

        incidentService.analyzeAndCreateIncidents(logs);

        System.out.println("Periodic analyze completed");
    }
}