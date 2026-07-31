package com.rms.recruitment_management_system.entity;

import java.time.LocalDateTime;
import java.util.Objects;

import com.rms.recruitment_management_system.enums.ApplicationStatus;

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
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(
    name = "applications",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_candidate_job",
            columnNames = {"candidate_id", "job_id"}
        )
    },
    indexes = {
        @Index(name = "idx_candidate", columnList = "candidate_id"),
        @Index(name = "idx_job", columnList = "job_id"),
        @Index(name = "idx_status", columnList = "application_status")
    }
)
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "application_id")
    private Long applicationId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_status", nullable = false, length = 30)
    private ApplicationStatus applicationStatus;

    @Column(name = "applied_at", nullable = false, updatable = false)
    private LocalDateTime appliedAt;

    public Application() {
    }

    public Application(Long applicationId,
                       Candidate candidate,
                       Job job,
                       ApplicationStatus applicationStatus,
                       LocalDateTime appliedAt) {

        this.applicationId = applicationId;
        this.candidate = candidate;
        this.job = job;
        this.applicationStatus = applicationStatus;
        this.appliedAt = appliedAt;
    }

    @PrePersist
    public void prePersist() {

        if (this.appliedAt == null) {
            this.appliedAt = LocalDateTime.now();
        }

        if (this.applicationStatus == null) {
            this.applicationStatus = ApplicationStatus.APPLIED;
        }
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public Candidate getCandidate() {
        return candidate;
    }

    public void setCandidate(Candidate candidate) {
        this.candidate = candidate;
    }

    public Job getJob() {
        return job;
    }

    public void setJob(Job job) {
        this.job = job;
    }

    public ApplicationStatus getApplicationStatus() {
        return applicationStatus;
    }

    public void setApplicationStatus(ApplicationStatus applicationStatus) {
        this.applicationStatus = applicationStatus;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }

    @Override
    public int hashCode() {
        return Objects.hash(applicationId);
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {
            return true;
        }

        if (!(obj instanceof Application)) {
            return false;
        }

        Application other = (Application) obj;

        return Objects.equals(applicationId, other.applicationId);
    }

    @Override
    public String toString() {
        return "Application [applicationId=" + applicationId
                + ", candidateId=" + (candidate != null ? candidate.getCandidateId() : null)
                + ", jobId=" + (job != null ? job.getJobId() : null)
                + ", applicationStatus=" + applicationStatus
                + ", appliedAt=" + appliedAt
                + "]";
    }

}