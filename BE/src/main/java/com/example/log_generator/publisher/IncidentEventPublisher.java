package com.example.log_generator.publisher;

import com.example.log_generator.model.Incident;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class IncidentEventPublisher {

    private final SimpMessagingTemplate messagingTemplate;

    public void publish(Incident incident) {
        messagingTemplate.convertAndSend(
                "/topic/incidents",
                incident
        );
    }
}
