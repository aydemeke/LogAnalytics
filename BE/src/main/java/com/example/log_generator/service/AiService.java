package com.example.log_generator.service;

import com.example.log_generator.model.AiResult;
import com.example.log_generator.model.LogEntry;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class AiService {
    private final WebClient webClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${openai.api.key}")
    private String apiKey;

    public AiService(WebClient.Builder builder) {
        this.webClient = builder.baseUrl("https://api.openai.com/v1").build();
    }

    public List<AiResult> analyzeLogs(List<LogEntry> logs) throws Exception {
        // 1️⃣ סינון לוגים חשובים בלבד
        List<LogEntry> relevantLogs = logs.stream()
                .filter(l -> l.getLevel().equals("ERROR") || l.getLevel().equals("WARN"))
                .collect(Collectors.toList());

        if (relevantLogs.isEmpty()) {
            return List.of(new AiResult("NO_INCIDENT"));
        }

        // 2️⃣ הפיכת לוגים למחרוזת descriptive
        String logText = relevantLogs.stream()
                .map(l -> String.format("[%s] [%s] %s (traceId=%s)",
                        l.getLevel(),
                        l.getService(),
                        l.getMessage(),
                        l.getTraceId()))
                .collect(Collectors.joining("\n"));

        // 3️⃣ prompt חזק וברור עם דוגמאות
        String prompt = """
                You are an automated incident detection engine.
                Analyze the logs and return ONLY valid JSON objects or an array of objects.
                Do not add explanations, Markdown, or extra text.

                Each incident must follow this schema:
                {
                  "title": "short incident name",
                  "rootCause": "probable technical cause",
                  "affectedService": "service name",
                  "severity": "LOW|MEDIUM|HIGH|CRITICAL",
                  "fingerprint": "stable identifier of the incident",
                  "recommendation": "actionable fix"
                }

                Example of correct output:
                [
                  {
                    "title": "DB timeout",
                    "rootCause": "connection pool exhausted",
                    "affectedService": "payment-service",
                    "severity": "HIGH",
                    "fingerprint": "payment-db-timeout",
                    "recommendation": "increase pool size"
                  }
                ]

                Logs to analyze:
        """ + logText;

        String aiResponse = analyze(prompt);

        String json = extractJson(aiResponse);

        if (json.trim().startsWith("[")) {
            return objectMapper.readValue(json, new TypeReference<List<AiResult>>() {});
        } else {
            AiResult single = objectMapper.readValue(json, AiResult.class);
            return List.of(single);
        }
    }

    private String extractJson(String aiResponse) {
        Pattern pattern = Pattern.compile("(\\{.*?\\}|\\[.*?\\])", Pattern.DOTALL);
        Matcher matcher = pattern.matcher(aiResponse);
        if (matcher.find()) {
            return matcher.group();
        }
        throw new IllegalArgumentException("No JSON found in AI response");
    }

    public String analyze(String prompt) {
        Map<String, Object> request = Map.of(
                "model", "gpt-4o-mini",
                "messages", List.of(
                        Map.of("role", "user", "content", prompt)
                ),
                "temperature", 0.5
        );

        Map response = webClient.post()
                .uri("/chat/completions")
                .header("Authorization", "Bearer " + apiKey)
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        return extractContent(response);
    }

    private String extractContent(Map response) {
        List choices = (List) response.get("choices");
        Map first = (Map) choices.get(0);
        Map message = (Map) first.get("message");

        return (String) message.get("content");
    }
}