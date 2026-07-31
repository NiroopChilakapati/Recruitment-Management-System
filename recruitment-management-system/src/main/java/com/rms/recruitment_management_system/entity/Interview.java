package com.rms.recruitment_management_system.entity;

import java.time.LocalDateTime;
import java.util.Objects;

import com.rms.recruitment_management_system.enums.InterviewStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(
    name = "interviews",
    indexes = {
        @Index(name = "idx_interview_application", columnList = "application_id"),
        @Index(name = "idx_interview_date", columnList = "interview_date"),
        @Index(name = "idx_interview_status", columnList = "status")
    }
)
public class Interview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "interview_id")
    private Long interviewId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    @Column(name = "interview_date", nullable = false)
    private LocalDateTime interviewDate;

    @Column(name = "interviewer_name", nullable = false, length = 100)
    private String interviewerName;

    @Column(name = "meeting_link", length = 500)
    private String meetingLink;

    @Column(name = "remarks", columnDefinition = "TEXT")
    private String remarks;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private InterviewStatus status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Interview() {
    }

    public Interview(Long interviewId,
                     Application application,
                     LocalDateTime interviewDate,
                     String interviewerName,
                     String meetingLink,
                     String remarks,
                     InterviewStatus status,
                     LocalDateTime createdAt) {

        this.interviewId = interviewId;
        this.application = application;
        this.interviewDate = interviewDate;
        this.interviewerName = interviewerName;
        this.meetingLink = meetingLink;
        this.remarks = remarks;
        this.status = status;
        this.createdAt = createdAt;
    }

    @PrePersist
    public void prePersist() {

        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }

        if (this.status == null) {
            this.status = InterviewStatus.SCHEDULED;
        }
    }

    public Long getInterviewId() {
        return interviewId;
    }

    public void setInterviewId(Long interviewId) {
        this.interviewId = interviewId;
    }

    public Application getApplication() {
        return application;
    }

    public void setApplication(Application application) {
        this.application = application;
    }

    public LocalDateTime getInterviewDate() {
        return interviewDate;
    }

    public void setInterviewDate(LocalDateTime interviewDate) {
        this.interviewDate = interviewDate;
    }

    public String getInterviewerName() {
        return interviewerName;
    }

    public void setInterviewerName(String interviewerName) {
        this.interviewerName = interviewerName;
    }

    public String getMeetingLink() {
        return meetingLink;
    }

    public void setMeetingLink(String meetingLink) {
        this.meetingLink = meetingLink;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public InterviewStatus getStatus() {
        return status;
    }

    public void setStatus(InterviewStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public int hashCode() {
        return Objects.hash(interviewId);
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Interview)) {
            return false;
        }

        Interview other = (Interview) obj;

        return Objects.equals(interviewId, other.interviewId);
    }

    @Override
    public String toString() {
        return "Interview [interviewId=" + interviewId
                + ", applicationId="
                + (application != null ? application.getApplicationId() : null)
                + ", interviewDate=" + interviewDate
                + ", interviewerName=" + interviewerName
                + ", status=" + status
                + "]";
    }

}