package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.rms.recruitment_management_system.dto.ApplicationRequest;
import com.rms.recruitment_management_system.dto.ApplicationResponse;
import com.rms.recruitment_management_system.enums.ApplicationStatus;
import com.rms.recruitment_management_system.service.ApplicationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public ResponseEntity<ApplicationResponse> applyForJob(
            @Valid @RequestBody ApplicationRequest request) {

        ApplicationResponse response = applicationService.applyForJob(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/me/apply/{jobId}")
    public ResponseEntity<ApplicationResponse> applyForCurrentCandidate(
            @PathVariable Long jobId) {

        System.out.println("======================================");
        System.out.println(">>> APPLY ENDPOINT HIT <<<");
        System.out.println("Job ID = " + jobId);
        System.out.println("======================================");

        ApplicationResponse response =
                applicationService.applyForCurrentCandidate(jobId);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/me")
    public ResponseEntity<List<ApplicationResponse>> getCurrentCandidateApplications() {

        return ResponseEntity.ok(
                applicationService.getCurrentCandidateApplications());
    }

    @GetMapping
    public ResponseEntity<List<ApplicationResponse>> getAllApplications() {

        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @GetMapping("/{applicationId}")
    public ResponseEntity<ApplicationResponse> getApplicationById(
            @PathVariable Long applicationId) {

        return ResponseEntity.ok(
                applicationService.getApplicationById(applicationId));
    }

    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<List<ApplicationResponse>> getApplicationsByCandidate(
            @PathVariable Long candidateId) {

        return ResponseEntity.ok(
                applicationService.getApplicationsByCandidate(candidateId));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<ApplicationResponse>> getApplicationsByJob(
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                applicationService.getApplicationsByJob(jobId));
    }

    @PutMapping("/{applicationId}/status")
    public ResponseEntity<ApplicationResponse> updateApplicationStatus(
            @PathVariable Long applicationId,
            @RequestParam ApplicationStatus status) {

        return ResponseEntity.ok(
                applicationService.updateApplicationStatus(
                        applicationId,
                        status));
    }

    @DeleteMapping("/{applicationId}")
    public ResponseEntity<String> deleteApplication(
            @PathVariable Long applicationId) {

        applicationService.deleteApplication(applicationId);

        return ResponseEntity.ok("Application deleted successfully.");
    }
}