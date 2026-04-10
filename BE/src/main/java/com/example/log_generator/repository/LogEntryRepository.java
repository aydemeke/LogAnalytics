package com.example.log_generator.repository;

import com.example.log_generator.model.LogEntry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface LogEntryRepository extends JpaRepository<LogEntry, Long> {

    List<LogEntry> findTop100ByOrderByTimestampDesc();
    List<LogEntry> findTop500ByOrderByTimestampDesc();
    List<LogEntry> findByLevel(String level);


    List<LogEntry> findByService(String service);

    List<LogEntry> findByTraceId(String traceId);

    List<LogEntry> findByTimestampBetween(LocalDateTime from, LocalDateTime to);

    Page<LogEntry> findAll(Pageable pageable);
//    List<LogEntry> findByTimestampAfterOrderByTimestampAsc(LocalDateTime time);
List<LogEntry> findByIdGreaterThanOrderByIdAsc(Long lastId);
}
