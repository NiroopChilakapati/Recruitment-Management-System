package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.ApplicationRequest;
import com.rms.recruitment_management_system.dto.ApplicationResponse;
import com.rms.recruitment_management_system.enums.ApplicationStatus;

public interface ApplicationService {

    ApplicationResponse applyForJob(ApplicationRequest request);

    List<ApplicationResponse> getAllApplications();

    ApplicationResponse getApplicationById(Long applicationId);

    List<ApplicationResponse> getApplicationsByCandidate(Long candidateId);

    List<ApplicationResponse> getApplicationsByJob(Long jobId);

    List<ApplicationResponse> getApplicationsByStatus(
            ApplicationStatus applicationStatus);

    ApplicationResponse updateApplicationStatus(
            Long applicationId,
            ApplicationStatus applicationStatus);

    void deleteApplication(Long applicationId);

    ApplicationResponse applyForCurrentCandidate(Long jobId);

    List<ApplicationResponse> getCurrentCandidateApplications();

}