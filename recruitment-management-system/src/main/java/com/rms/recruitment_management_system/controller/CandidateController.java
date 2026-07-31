package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.rms.recruitment_management_system.dto.CandidateRequest;
import com.rms.recruitment_management_system.dto.CandidateResponse;
import com.rms.recruitment_management_system.service.CandidateService;
import com.rms.recruitment_management_system.dto.CandidateProfileRequest;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/candidates")
@Validated
public class CandidateController {

    private final CandidateService candidateService;

    public CandidateController(CandidateService candidateService) {
        this.candidateService = candidateService;
    }

    @PostMapping
    public ResponseEntity<CandidateResponse> createCandidate(
            @Valid @RequestBody CandidateRequest request) {

        CandidateResponse response = candidateService.createCandidate(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<CandidateResponse>> getAllCandidates() {

        return ResponseEntity.ok(candidateService.getAllCandidates());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CandidateResponse> getCandidateById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                candidateService.getCandidateById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CandidateResponse> updateCandidate(
            @PathVariable Long id,
            @Valid @RequestBody CandidateRequest request) {

        return ResponseEntity.ok(
                candidateService.updateCandidate(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCandidate(
            @PathVariable Long id) {

        candidateService.deleteCandidate(id);

        return ResponseEntity.ok(
                "Candidate deleted successfully.");
    }

    @GetMapping("/skills/{skill}")
    public ResponseEntity<List<CandidateResponse>> getCandidatesBySkill(
            @PathVariable String skill) {

        return ResponseEntity.ok(
                candidateService.getCandidatesBySkill(skill));
    }

    @GetMapping("/me")
    public ResponseEntity<CandidateResponse> getCurrentCandidate() {

        return ResponseEntity.ok(
                candidateService.getCurrentCandidate());
    }

    @PutMapping("/me")
    public ResponseEntity<CandidateResponse> updateCurrentCandidate(
            @Valid @RequestBody CandidateProfileRequest request) {

        return ResponseEntity.ok(
                candidateService.updateCurrentCandidate(request));
    }
}