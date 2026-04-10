package com.example.log_generator.service;

import com.example.log_generator.model.Incident;
import com.example.log_generator.model.LogEntry;
import com.example.log_generator.repository.LogEntryRepository;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;
import java.util.UUID;

@Getter
@Service
@RequiredArgsConstructor
public class LogGeneratorService {
//    private LocalDateTime lastProcessedTime = LocalDateTime.MIN;
    private Long lastProcessedId = 0L;

    private final LogEntryRepository repository;
    private final IncidentService incidentService;
    private final Random random = new Random();

    private final String[] services = {"payment-service", "order-service", "user-service"};
    private final String[] errorMessages = {
            "DB connection timeout",
            "Cache miss error",
            "Null pointer exception",
            "Failed to call external API"
    };
    private final String[] warningMessages = {
            "Slow response detected",
            "Retry limit approaching",
            "High memory usage"
    };
    private final String[] infoMessages = {
            "User login successful",
            "Order created",
            "Payment processed"
    };

    @Transactional
    public void generateInitialLogs(int count) {
        System.out.println("Starting generation of " + count + " initial logs...");

        for (int i = 0; i < count; i++) {
            LogEntry log = new LogEntry();
            log.setTimestamp(LocalDateTime.now());
            log.setLevel(i % 10 == 0 ? "ERROR" : "INFO"); // ככה יהיו גם ERROR
            log.setService(services[i % services.length]);
            log.setMessage("Initial log " + i);
            log.setTraceId(UUID.randomUUID().toString());
            repository.save(log);
        }

        repository.flush();
        System.out.println("Initial logs generated!");
    }

    @Scheduled(fixedRate = 1000)
    public void generatePeriodicLogs() {
        LogEntry log = new LogEntry();
        log.setTimestamp(LocalDateTime.now());
        log.setLevel(Math.random() < 0.1 ? "ERROR" : "INFO");
        log.setService(services[random.nextInt(services.length)]);
        log.setMessage("Periodic log at " + LocalDateTime.now());
        log.setTraceId(UUID.randomUUID().toString());
        repository.save(log);
        System.out.println("Periodic log saved: " + log.getMessage());

        try {
            analyzeLatestLogs();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public void analyzeLatestLogs() throws Exception{
        // fetch only new logs from db
        List<LogEntry> logs =
                repository.findByIdGreaterThanOrderByIdAsc(lastProcessedId);

        if (logs.isEmpty()) {
            return;
        }

        List<Incident> incidents = incidentService.analyzeAndCreateIncidents(logs);

        // update the last log id
        lastProcessedId = logs.get(logs.size() - 1).getId();

        System.out.println("Initial logs analyzed, incidents created: " + incidents.size());
    }

}