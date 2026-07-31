package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rms.recruitment_management_system.dto.ApplicationRequest;
import com.rms.recruitment_management_system.dto.ApplicationResponse;
import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.Job;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.ApplicationStatus;
import com.rms.recruitment_management_system.exception.BadRequestException;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.ApplicationRepository;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.JobRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.ApplicationService;

@Service
@Transactional
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public ApplicationServiceImpl(
            ApplicationRepository applicationRepository,
            CandidateRepository candidateRepository,
            JobRepository jobRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.candidateRepository = candidateRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    @Override
    public ApplicationResponse applyForJob(ApplicationRequest request) {

        Candidate candidate = candidateRepository.findById(request.getCandidateId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Candidate not found with id: " + request.getCandidateId()));

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id: " + request.getJobId()));

        if (applicationRepository.existsByCandidateAndJob(candidate, job)) {
            throw new BadRequestException("Candidate has already applied for this job.");
        }

        Application application = new Application();
        application.setCandidate(candidate);
        application.setJob(job);
        application.setApplicationStatus(ApplicationStatus.APPLIED);

        Application savedApplication = applicationRepository.save(application);

        return mapToResponse(savedApplication);
    }

    @Override
    public ApplicationResponse applyForCurrentCandidate(Long jobId) {

        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found with email: " + email));

        Candidate candidate = candidateRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Candidate profile not found."));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id: " + jobId));

        if (applicationRepository.existsByCandidateAndJob(candidate, job)) {
            throw new BadRequestException(
                    "You have already applied for this job.");
        }

        Application application = new Application();
        application.setCandidate(candidate);
        application.setJob(job);
        application.setApplicationStatus(ApplicationStatus.APPLIED);

        Application savedApplication = applicationRepository.save(application);

        return mapToResponse(savedApplication);
    }

    @Transactional(readOnly = true)
    @Override
    public List<ApplicationResponse> getCurrentCandidateApplications() {

        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found with email: " + email));

        Candidate candidate = candidateRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Candidate profile not found."));

        return applicationRepository.findByCandidateWithDetails(candidate)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    @Override
    public List<ApplicationResponse> getAllApplications() {

        return applicationRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    @Override
    public ApplicationResponse getApplicationById(Long applicationId) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: " + applicationId));

        return mapToResponse(application);
    }

    @Transactional(readOnly = true)
    @Override
    public List<ApplicationResponse> getApplicationsByCandidate(Long candidateId) {

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Candidate not found with id: " + candidateId));

        return applicationRepository.findByCandidateWithDetails(candidate)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    @Override
    public List<ApplicationResponse> getApplicationsByJob(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id: " + jobId));

        return applicationRepository.findByJob(job)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    @Override
    public List<ApplicationResponse> getApplicationsByStatus(
            ApplicationStatus applicationStatus) {

        return applicationRepository.findByApplicationStatus(applicationStatus)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ApplicationResponse updateApplicationStatus(
            Long applicationId,
            ApplicationStatus applicationStatus) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: " + applicationId));

        application.setApplicationStatus(applicationStatus);

        Application updatedApplication = applicationRepository.save(application);

        return mapToResponse(updatedApplication);
    }

    @Override
    public void deleteApplication(Long applicationId) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: " + applicationId));

        applicationRepository.delete(application);
    }

    private ApplicationResponse mapToResponse(Application application) {

        Candidate candidate = application.getCandidate();
        User user = candidate.getUser();
        Job job = application.getJob();

        ApplicationResponse response = new ApplicationResponse();

        response.setApplicationId(application.getApplicationId());

        response.setCandidateId(candidate.getCandidateId());

        response.setCandidateName(
                user.getFirstName() + " " + user.getLastName());

        response.setJobId(job.getJobId());

        response.setJobTitle(job.getJobTitle());

        response.setCompanyName(job.getCompany().getCompanyName());

        response.setApplicationStatus(
                application.getApplicationStatus());

        response.setAppliedAt(application.getAppliedAt());

        return response;
    }
}