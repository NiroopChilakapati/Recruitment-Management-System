package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.InterviewRequest;
import com.rms.recruitment_management_system.dto.InterviewResponse;
import com.rms.recruitment_management_system.enums.InterviewStatus;

public interface InterviewService {

    InterviewResponse scheduleInterview(InterviewRequest interviewRequest);

    InterviewResponse getInterviewById(Long interviewId);

    List<InterviewResponse> getAllInterviews();

    List<InterviewResponse> getInterviewsByApplication(Long applicationId);

    List<InterviewResponse> getInterviewsByStatus(
            InterviewStatus status);

    InterviewResponse updateInterview(
            Long interviewId,
            InterviewRequest interviewRequest);

    InterviewResponse updateInterviewStatus(
            Long interviewId,
            InterviewStatus status);

    void deleteInterview(Long interviewId);

    List<InterviewResponse> getCurrentCandidateInterviews();

}