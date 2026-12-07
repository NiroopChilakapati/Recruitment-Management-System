
package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rms.recruitment_management_system.dto.CandidateAdminResponse;
import com.rms.recruitment_management_system.service.CandidateAdminService;

@RestController
@RequestMapping("/api/admin/candidates")
public class AdminCandidateController {

    private final CandidateAdminService candidateAdminService;

    public AdminCandidateController(
            CandidateAdminService candidateAdminService) {

        this.candidateAdminService = candidateAdminService;
    }

    @GetMapping
    public ResponseEntity<List<CandidateAdminResponse>> getAllCandidates() {

        return ResponseEntity.ok(
                candidateAdminService.getAllCandidates());
    }

    @GetMapping("/{candidateId}")
    public ResponseEntity<CandidateAdminResponse> getCandidateById(
            @PathVariable Long candidateId) {

        return ResponseEntity.ok(
                candidateAdminService.getCandidateById(candidateId));
    }

    @PatchMapping("/{candidateId}/block")
    public ResponseEntity<CandidateAdminResponse> blockCandidate(
            @PathVariable Long candidateId) {

        return ResponseEntity.ok(
                candidateAdminService.blockCandidate(candidateId));
    }

    @PatchMapping("/{candidateId}/unblock")
    public ResponseEntity<CandidateAdminResponse> unblockCandidate(
            @PathVariable Long candidateId) {

        return ResponseEntity.ok(
                candidateAdminService.unblockCandidate(candidateId));
    }

    @DeleteMapping("/{candidateId}")
    public ResponseEntity<Void> deleteCandidate(
            @PathVariable Long candidateId) {

        candidateAdminService.deleteCandidate(candidateId);

        return ResponseEntity.noContent().build();
    }
}
