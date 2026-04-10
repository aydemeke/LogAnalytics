package com.example.log_generator.controller;

import com.example.log_generator.model.Incident;
import com.example.log_generator.model.LogEntry;
import com.example.log_generator.repository.LogEntryRepository;
import com.example.log_generator.service.IncidentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/incidents")
@RequiredArgsConstructor
public class IncidentController {

    private final IncidentService incidentService;
    private final LogEntryRepository logRepository;

    @PostMapping("/analyze")
    public List<Incident> analyze() throws Exception {

        List<LogEntry> logs = logRepository.findAll(Sort.by(Sort.Direction.ASC, "timestamp"))
                .stream()
                .filter(l -> l.getLevel().equals("ERROR") || l.getLevel().equals("WARN"))
                .collect(Collectors.toList());

        return incidentService.analyzeAndCreateIncidents(logs);
    }

    @GetMapping
    public List<Incident> getAll() {
        return incidentService.getAll();
    }

    @GetMapping("/severity")
    public Map<String, Long> severityStats() {
        return incidentService.getAll()
                .stream()
                .collect(Collectors.groupingBy(
                        Incident::getSeverity,
                        Collectors.counting()
                ));
    }

    @GetMapping("/fingerprints")
    public Map<String, Long> recurringIncidents() {
        return incidentService.getAll()
                .stream()
                .collect(Collectors.groupingBy(
                        Incident::getFingerprint,
                        Collectors.counting()
                ));
    }
}