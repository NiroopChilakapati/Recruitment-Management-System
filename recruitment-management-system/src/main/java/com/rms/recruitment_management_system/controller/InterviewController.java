package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.rms.recruitment_management_system.dto.InterviewRequest;
import com.rms.recruitment_management_system.dto.InterviewResponse;
import com.rms.recruitment_management_system.enums.InterviewStatus;
import com.rms.recruitment_management_system.service.InterviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping
    public ResponseEntity<InterviewResponse> scheduleInterview(
            @Valid @RequestBody InterviewRequest interviewRequest) {

        InterviewResponse response =
                interviewService.scheduleInterview(interviewRequest);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<InterviewResponse>> getAllInterviews() {

        return ResponseEntity.ok(interviewService.getAllInterviews());
    }

    @GetMapping("/{interviewId}")
    public ResponseEntity<InterviewResponse> getInterviewById(
            @PathVariable Long interviewId) {

        return ResponseEntity.ok(
                interviewService.getInterviewById(interviewId));
    }

    @GetMapping("/application/{applicationId}")
    public ResponseEntity<List<InterviewResponse>> getInterviewsByApplication(
            @PathVariable Long applicationId) {

        return ResponseEntity.ok(
                interviewService.getInterviewsByApplication(applicationId));
    }

    @GetMapping("/status")
    public ResponseEntity<List<InterviewResponse>> getInterviewsByStatus(
            @RequestParam InterviewStatus status) {

        return ResponseEntity.ok(
                interviewService.getInterviewsByStatus(status));
    }

    @PutMapping("/{interviewId}")
    public ResponseEntity<InterviewResponse> updateInterview(
            @PathVariable Long interviewId,
            @Valid @RequestBody InterviewRequest interviewRequest) {

        return ResponseEntity.ok(
                interviewService.updateInterview(
                        interviewId,
                        interviewRequest));
    }

    @PatchMapping("/{interviewId}/status")
    public ResponseEntity<InterviewResponse> updateInterviewStatus(
            @PathVariable Long interviewId,
            @RequestParam InterviewStatus status) {

        return ResponseEntity.ok(
                interviewService.updateInterviewStatus(
                        interviewId,
                        status));
    }

    @DeleteMapping("/{interviewId}")
    public ResponseEntity<Void> deleteInterview(
            @PathVariable Long interviewId) {

        interviewService.deleteInterview(interviewId);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<List<InterviewResponse>> getCurrentCandidateInterviews() {

        return ResponseEntity.ok(
                interviewService.getCurrentCandidateInterviews());
    }

}