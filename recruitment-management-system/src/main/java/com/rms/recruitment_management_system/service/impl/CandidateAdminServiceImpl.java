
package com.rms.recruitment_management_system.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rms.recruitment_management_system.dto.CandidateAdminResponse;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.exception.CandidateDeletionConflictException;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.ApplicationRepository;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.CandidateAdminService;

@Service
@Transactional
public class CandidateAdminServiceImpl implements CandidateAdminService {

    private final CandidateRepository candidateRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;

    public CandidateAdminServiceImpl(
            CandidateRepository candidateRepository,
            UserRepository userRepository,
            ApplicationRepository applicationRepository) {

        this.candidateRepository = candidateRepository;
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CandidateAdminResponse> getAllCandidates() {

        return candidateRepository.findAllWithUser()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CandidateAdminResponse getCandidateById(Long candidateId) {

        Candidate candidate = getCandidate(candidateId);

        return mapToResponse(candidate);
    }

    @Override
    public CandidateAdminResponse blockCandidate(Long candidateId) {

        Candidate candidate = getCandidate(candidateId);
        User user = candidate.getUser();

        user.setEnabled(false);
        userRepository.save(user);

        return mapToResponse(candidate);
    }

    @Override
    public CandidateAdminResponse unblockCandidate(Long candidateId) {

        Candidate candidate = getCandidate(candidateId);
        User user = candidate.getUser();

        user.setEnabled(true);
        userRepository.save(user);

        return mapToResponse(candidate);
    }

    @Override
    public void deleteCandidate(Long candidateId) {

        Candidate candidate = getCandidate(candidateId);
        User user = candidate.getUser();

        long applicationCount =
                applicationRepository.countByCandidate(candidate);

        if (applicationCount > 0) {
            throw new CandidateDeletionConflictException(
                    "This candidate cannot be deleted because "
                    + applicationCount
                    + " application(s) are associated with the profile.");
        }

        candidateRepository.delete(candidate);
        userRepository.delete(user);
    }

    private Candidate getCandidate(Long candidateId) {

        return candidateRepository.findByIdWithUser(candidateId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Candidate not found with ID: " + candidateId));
    }

    private CandidateAdminResponse mapToResponse(Candidate candidate) {

        User user = candidate.getUser();

        CandidateAdminResponse response = new CandidateAdminResponse();

        response.setCandidateId(candidate.getCandidateId());
        response.setUserId(user.getUserId());

        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhoneNumber());

        response.setEnabled(user.getEnabled());

        response.setDateOfBirth(candidate.getDateOfBirth());
        response.setGender(candidate.getGender());
        response.setAddress(candidate.getAddress());
        response.setCity(candidate.getCity());
        response.setState(candidate.getState());
        response.setCountry(candidate.getCountry());
        response.setPincode(candidate.getPincode());

        response.setExperience(candidate.getExperience());
        response.setCurrentCompany(candidate.getCurrentCompany());
        response.setCurrentDesignation(candidate.getCurrentDesignation());
        response.setHighestQualification(candidate.getHighestQualification());
        response.setSkills(candidate.getSkills());

        response.setResumePath(candidate.getResumePath());
        response.setLinkedinUrl(candidate.getLinkedinUrl());
        response.setGithubUrl(candidate.getGithubUrl());
        response.setPortfolioUrl(candidate.getPortfolioUrl());

        response.setApplicationCount(
                applicationRepository.countByCandidate(candidate));

        return response;
    }
}
