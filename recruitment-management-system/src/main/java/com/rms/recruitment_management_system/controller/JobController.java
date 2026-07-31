package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.rms.recruitment_management_system.dto.JobRequest;
import com.rms.recruitment_management_system.dto.JobResponse;
import com.rms.recruitment_management_system.service.JobService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    public ResponseEntity<JobResponse> createJob(
            @Valid @RequestBody JobRequest request) {

        JobResponse response = jobService.createJob(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<?> getAllJobs() {

        try {
            return ResponseEntity.ok(jobService.getAllJobs());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(e.getMessage());
        }
    }

    @GetMapping("/{jobId}")
    public ResponseEntity<JobResponse> getJobById(
            @PathVariable Long jobId) {

        return ResponseEntity.ok(jobService.getJobById(jobId));
    }

    @PutMapping("/{jobId}")
    public ResponseEntity<JobResponse> updateJob(
            @PathVariable Long jobId,
            @Valid @RequestBody JobRequest request) {

        JobResponse response = jobService.updateJob(jobId, request);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{jobId}")
    public ResponseEntity<String> deleteJob(
            @PathVariable Long jobId) {

        jobService.deleteJob(jobId);

        return ResponseEntity.ok("Job deleted successfully.");
    }

    @GetMapping("/active")
    public ResponseEntity<List<JobResponse>> getActiveJobs() {

        return ResponseEntity.ok(jobService.getActiveJobs());
    }

    @GetMapping("/location/{location}")
    public ResponseEntity<List<JobResponse>> getJobsByLocation(
            @PathVariable String location) {

        return ResponseEntity.ok(jobService.getJobsByLocation(location));
    }

}