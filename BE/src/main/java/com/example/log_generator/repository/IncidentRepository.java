package com.example.log_generator.repository;

import com.example.log_generator.model.Incident;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface IncidentRepository extends JpaRepository<Incident, Long> {
    Optional<Incident> findByFingerprint(String fingerprint);
}
