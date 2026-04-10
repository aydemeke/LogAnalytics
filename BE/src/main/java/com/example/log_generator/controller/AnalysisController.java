package com.example.log_generator.controller;

import com.example.log_generator.model.AiResult;
import com.example.log_generator.model.LogEntry;
import com.example.log_generator.repository.LogEntryRepository;
import com.example.log_generator.service.AiService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {
    private final LogEntryRepository logEntryRepository;
    private final AiService aiService;

    public AnalysisController(LogEntryRepository logEntryRepository, AiService aiService) {
        this.logEntryRepository = logEntryRepository;
        this.aiService = aiService;
    }

    @PostMapping("/logs")
    public List<AiResult> analyzeLogs() {
        List<LogEntry> logs = logEntryRepository.findTop100ByOrderByTimestampDesc();
        try {
            return aiService.analyzeLogs(logs);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
