package com.example.log_generator.model;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL) // כדי ששדות null לא יופיעו ב-JSON
public class AiResult {

    private String title;
    private String rootCause;
    private String affectedService;
    private String severity;
    private String fingerprint;
    private String recommendation;

    // 🟢 בנאי ריק דרוש ל-Jackson
    public AiResult() {}

    // 🟢 בנאי שמקבל רק title
    public AiResult(String title) {
        this.title = title;
    }

    // 🟢 בנאי מלא
    public AiResult(String title, String rootCause, String affectedService,
                    String severity, String fingerprint, String recommendation) {
        this.title = title;
        this.rootCause = rootCause;
        this.affectedService = affectedService;
        this.severity = severity;
        this.fingerprint = fingerprint;
        this.recommendation = recommendation;
    }

    // 🔹 גטרים/סטרים
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getRootCause() { return rootCause; }
    public void setRootCause(String rootCause) { this.rootCause = rootCause; }

    public String getAffectedService() { return affectedService; }
    public void setAffectedService(String affectedService) { this.affectedService = affectedService; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getFingerprint() { return fingerprint; }
    public void setFingerprint(String fingerprint) { this.fingerprint = fingerprint; }

    public String getRecommendation() { return recommendation; }
    public void setRecommendation(String recommendation) { this.recommendation = recommendation; }
}