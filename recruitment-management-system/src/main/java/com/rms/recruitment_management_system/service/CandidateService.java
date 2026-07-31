package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.CandidateRequest;
import com.rms.recruitment_management_system.dto.CandidateResponse;
import com.rms.recruitment_management_system.dto.CandidateProfileRequest;

public interface CandidateService {

    CandidateResponse createCandidate(CandidateRequest request);

    List<CandidateResponse> getAllCandidates();

    CandidateResponse getCandidateById(Long candidateId);

    CandidateResponse updateCandidate(Long candidateId,
                                      CandidateRequest request);

    void deleteCandidate(Long candidateId);

    List<CandidateResponse> getCandidatesBySkill(String skill);

    CandidateResponse getCurrentCandidate();

    CandidateResponse updateCurrentCandidate(
            CandidateProfileRequest request);

}