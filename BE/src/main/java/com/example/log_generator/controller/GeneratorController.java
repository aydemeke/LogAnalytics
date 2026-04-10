package com.example.log_generator.controller;

import com.example.log_generator.model.LogEntry;
import com.example.log_generator.service.LogGeneratorService;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/generator")
public class GeneratorController {
    private final LogGeneratorService generatorService;

    public GeneratorController(LogGeneratorService generatorService) {
        this.generatorService = generatorService;
    }

    @PostMapping("/start")
    public String start(@RequestParam(defaultValue = "10") int count) {
        generatorService.generatePeriodicLogs();
        return count + " logs generated";
    }

    @GetMapping("/logs")
    public List<LogEntry> getLogs(
            @RequestParam(required = false) String level,
            @RequestParam(required = false) String service,
            @RequestParam(required = false) String traceId,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size) {

        if (page != null && size != null) {
            Pageable pageable = PageRequest.of(page, size);
            return generatorService.getRepository().findAll(pageable).getContent();
        }
        if (level != null) return generatorService.getRepository().findByLevel(level);
        if (service != null) return generatorService.getRepository().findByService(service);
        if (traceId != null) return generatorService.getRepository().findByTraceId(traceId);
        return generatorService.getRepository().findAll();
    }
}
