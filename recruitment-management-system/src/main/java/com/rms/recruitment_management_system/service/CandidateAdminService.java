
package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.CandidateAdminResponse;

public interface CandidateAdminService {

    List<CandidateAdminResponse> getAllCandidates();

    CandidateAdminResponse getCandidateById(Long candidateId);

    CandidateAdminResponse blockCandidate(Long candidateId);

    CandidateAdminResponse unblockCandidate(Long candidateId);

    void deleteCandidate(Long candidateId);
}
