package com.rms.recruitment_management_system.service.impl;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rms.recruitment_management_system.dto.InterviewRequest;
import com.rms.recruitment_management_system.dto.InterviewResponse;
import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.Interview;
import com.rms.recruitment_management_system.entity.Job;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.ApplicationStatus;
import com.rms.recruitment_management_system.enums.InterviewStatus;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.ApplicationRepository;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.InterviewRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.InterviewService;

@Service
@Transactional
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final CandidateRepository candidateRepository;

    public InterviewServiceImpl(
            InterviewRepository interviewRepository,
            ApplicationRepository applicationRepository,
            UserRepository userRepository,
            CandidateRepository candidateRepository) {

        this.interviewRepository = interviewRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.candidateRepository = candidateRepository;
    }


    @Override
    public InterviewResponse scheduleInterview(InterviewRequest request) {

        Application application = applicationRepository
                .findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: "
                                + request.getApplicationId()));

        Interview interview = new Interview();

        interview.setApplication(application);
        interview.setInterviewDate(request.getInterviewDate());
        interview.setInterviewerName(request.getInterviewerName());
        interview.setMeetingLink(request.getMeetingLink());
        interview.setRemarks(request.getRemarks());
        interview.setStatus(InterviewStatus.SCHEDULED);

        application.setApplicationStatus(
                ApplicationStatus.INTERVIEW_SCHEDULED);

        applicationRepository.save(application);

        Interview savedInterview = interviewRepository.save(interview);

        return mapToResponse(savedInterview);
    }

    @Override
    @Transactional(readOnly = true)
    public InterviewResponse getInterviewById(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Interview not found with id: " + interviewId));

        return mapToResponse(interview);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InterviewResponse> getAllInterviews() {

        return interviewRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InterviewResponse> getInterviewsByApplication(
            Long applicationId) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: "
                                + applicationId));

        return interviewRepository.findByApplication(application)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InterviewResponse> getInterviewsByStatus(
            InterviewStatus status) {

        return interviewRepository.findByStatus(status)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InterviewResponse> getCurrentCandidateInterviews() {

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

        List<Application> applications =
                applicationRepository.findByCandidate(candidate);

        List<Interview> interviews = new ArrayList<>();

        for (Application application : applications) {
            interviews.addAll(
                    interviewRepository.findByApplication(application));
        }

        return interviews.stream()
                .sorted(Comparator.comparing(
                        Interview::getInterviewDate).reversed())
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public InterviewResponse updateInterview(
            Long interviewId,
            InterviewRequest request) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Interview not found with id: " + interviewId));

        Application application = applicationRepository
                .findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found with id: "
                                + request.getApplicationId()));

        interview.setApplication(application);
        interview.setInterviewDate(request.getInterviewDate());
        interview.setInterviewerName(request.getInterviewerName());
        interview.setMeetingLink(request.getMeetingLink());
        interview.setRemarks(request.getRemarks());

        Interview updatedInterview = interviewRepository.save(interview);

        return mapToResponse(updatedInterview);
    }

    @Override
    public InterviewResponse updateInterviewStatus(
            Long interviewId,
            InterviewStatus status) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Interview not found with id: " + interviewId));

        interview.setStatus(status);

        Application application = interview.getApplication();

        if (status == InterviewStatus.COMPLETED) {

            application.setApplicationStatus(
                    ApplicationStatus.INTERVIEW_COMPLETED);

            applicationRepository.save(application);

        } else if (status == InterviewStatus.SCHEDULED
                || status == InterviewStatus.RESCHEDULED) {

            application.setApplicationStatus(
                    ApplicationStatus.INTERVIEW_SCHEDULED);

            applicationRepository.save(application);
        }

        Interview updatedInterview = interviewRepository.save(interview);

        return mapToResponse(updatedInterview);
    }

    @Override
    public void deleteInterview(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Interview not found with id: " + interviewId));

        interviewRepository.delete(interview);
    }

    private InterviewResponse mapToResponse(Interview interview) {

        Application application = interview.getApplication();
        Candidate candidate = application.getCandidate();
        User user = candidate.getUser();
        Job job = application.getJob();

        String candidateName =
                user.getFirstName() + " " + user.getLastName();

        return new InterviewResponse(
                interview.getInterviewId(),
                application.getApplicationId(),
                candidate.getCandidateId(),
                candidateName,
                job.getJobId(),
                job.getJobTitle(),
                interview.getInterviewDate(),
                interview.getInterviewerName(),
                interview.getMeetingLink(),
                interview.getRemarks(),
                interview.getStatus(),
                interview.getCreatedAt());
    }
}