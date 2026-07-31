package com.rms.recruitment_management_system.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.rms.recruitment_management_system.enums.JobType;

public class JobResponse {

    private Long jobId;
    private String jobTitle;
    private String jobDescription;
    private String requiredSkills;
    private Integer experienceRequired;
    private BigDecimal salary;
    private String location;
    private JobType jobType;
    private Integer vacancies;
    private LocalDate applicationDeadline;
    private Boolean active;
    private LocalDateTime createdAt;
    private Long companyId;
    private String companyName;

    public JobResponse() {
    }

    public JobResponse(Long jobId, String jobTitle, String jobDescription,
            String requiredSkills, Integer experienceRequired,
            BigDecimal salary, String location, JobType jobType,
            Integer vacancies, LocalDate applicationDeadline,
            Boolean active, LocalDateTime createdAt,
            Long companyId, String companyName) {

        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.jobDescription = jobDescription;
        this.requiredSkills = requiredSkills;
        this.experienceRequired = experienceRequired;
        this.salary = salary;
        this.location = location;
        this.jobType = jobType;
        this.vacancies = vacancies;
        this.applicationDeadline = applicationDeadline;
        this.active = active;
        this.createdAt = createdAt;
        this.companyId = companyId;
        this.companyName = companyName;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getJobDescription() {
        return jobDescription;
    }

    public void setJobDescription(String jobDescription) {
        this.jobDescription = jobDescription;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(String requiredSkills) {
        this.requiredSkills = requiredSkills;
    }

    public Integer getExperienceRequired() {
        return experienceRequired;
    }

    public void setExperienceRequired(Integer experienceRequired) {
        this.experienceRequired = experienceRequired;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    public void setSalary(BigDecimal salary) {
        this.salary = salary;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public JobType getJobType() {
        return jobType;
    }

    public void setJobType(JobType jobType) {
        this.jobType = jobType;
    }

    public Integer getVacancies() {
        return vacancies;
    }

    public void setVacancies(Integer vacancies) {
        this.vacancies = vacancies;
    }

    public LocalDate getApplicationDeadline() {
        return applicationDeadline;
    }

    public void setApplicationDeadline(LocalDate applicationDeadline) {
        this.applicationDeadline = applicationDeadline;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Long getCompanyId() {
        return companyId;
    }

    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

}