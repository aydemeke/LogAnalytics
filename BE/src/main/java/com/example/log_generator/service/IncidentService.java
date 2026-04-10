package com.example.log_generator.service;

import com.example.log_generator.model.AiResult;
import com.example.log_generator.model.Incident;
import com.example.log_generator.model.LogEntry;
import com.example.log_generator.publisher.IncidentEventPublisher;
import com.example.log_generator.repository.IncidentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class IncidentService {

    private final IncidentRepository repository;
    private final AiService aiService;
    private final IncidentEventPublisher incidentEventPublisher;

    public List<Incident> getAll() {
        return repository.findAll(
                Sort.by(Sort.Direction.DESC, "createdAt")
        );
    }

    public List<Incident> analyzeAndCreateIncidents(List<LogEntry> logs) throws Exception {

        List<AiResult> results = aiService.analyzeLogs(logs);

        List<Incident> created = new ArrayList<>();

        for (AiResult r : results) {

            if ("NO_INCIDENT".equalsIgnoreCase(r.getTitle()))
                continue;

            Optional<Incident> existing =
                    repository.findByFingerprint(r.getFingerprint());

            Incident incident;

            if (existing.isPresent()) {

                incident = existing.get();
                incident.setUpdatedAt(LocalDateTime.now());
                incident.setStatus("INVESTIGATING");

            } else {
                incident = new Incident();
                incident.setCreatedAt(LocalDateTime.now());
                incident.setStatus("OPEN");
            }

            incident.setTitle(r.getTitle());
            incident.setDescription(
                    r.getRootCause() + "\nRecommendation: " + r.getRecommendation()
            );
            incident.setSeverity(r.getSeverity());
            incident.setFingerprint(r.getFingerprint());
            incident.setUpdatedAt(LocalDateTime.now());

            Incident saved = repository.save(incident);
            incidentEventPublisher.publish(saved);

            created.add(incident);
        }

        return created;
    }
}