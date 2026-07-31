package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.rms.recruitment_management_system.dto.CandidateRequest;
import com.rms.recruitment_management_system.dto.CandidateResponse;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.CandidateService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import com.rms.recruitment_management_system.dto.CandidateProfileRequest;

@Service
@Transactional
public class CandidateServiceImpl implements CandidateService {

    private final CandidateRepository candidateRepository;
    private final UserRepository userRepository;

    public CandidateServiceImpl(CandidateRepository candidateRepository,
                                UserRepository userRepository) {
        this.candidateRepository = candidateRepository;
        this.userRepository = userRepository;
    }

    @Override
    public CandidateResponse createCandidate(CandidateRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id : " + request.getUserId()));

        if (candidateRepository.existsByUser(user)) {
            throw new RuntimeException("Candidate profile already exists for this user.");
        }

        Candidate candidate = new Candidate();

        candidate.setUser(user);
        candidate.setDateOfBirth(request.getDateOfBirth());
        candidate.setGender(request.getGender());
        candidate.setAddress(request.getAddress());
        candidate.setCity(request.getCity());
        candidate.setState(request.getState());
        candidate.setCountry(request.getCountry());
        candidate.setPincode(request.getPincode());
        candidate.setExperience(request.getExperience());
        candidate.setCurrentCompany(request.getCurrentCompany());
        candidate.setCurrentDesignation(request.getCurrentDesignation());
        candidate.setHighestQualification(request.getHighestQualification());
        candidate.setSkills(request.getSkills());
        candidate.setResumePath(request.getResumePath());
        candidate.setLinkedinUrl(request.getLinkedinUrl());
        candidate.setGithubUrl(request.getGithubUrl());
        candidate.setPortfolioUrl(request.getPortfolioUrl());

        Candidate savedCandidate = candidateRepository.save(candidate);

        return mapToResponse(savedCandidate);
    }

    @Override
    public List<CandidateResponse> getAllCandidates() {

        return candidateRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CandidateResponse getCandidateById(Long candidateId) {

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Candidate not found with id : " + candidateId));

        return mapToResponse(candidate);
    }

    @Override
    public CandidateResponse updateCandidate(Long candidateId, CandidateRequest request) {

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Candidate not found with id : " + candidateId));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id : " + request.getUserId()));

        candidate.setUser(user);
        candidate.setDateOfBirth(request.getDateOfBirth());
        candidate.setGender(request.getGender());
        candidate.setAddress(request.getAddress());
        candidate.setCity(request.getCity());
        candidate.setState(request.getState());
        candidate.setCountry(request.getCountry());
        candidate.setPincode(request.getPincode());
        candidate.setExperience(request.getExperience());
        candidate.setCurrentCompany(request.getCurrentCompany());
        candidate.setCurrentDesignation(request.getCurrentDesignation());
        candidate.setHighestQualification(request.getHighestQualification());
        candidate.setSkills(request.getSkills());
        candidate.setResumePath(request.getResumePath());
        candidate.setLinkedinUrl(request.getLinkedinUrl());
        candidate.setGithubUrl(request.getGithubUrl());
        candidate.setPortfolioUrl(request.getPortfolioUrl());

        Candidate updatedCandidate = candidateRepository.save(candidate);

        return mapToResponse(updatedCandidate);
    }

    @Override
    public void deleteCandidate(Long candidateId) {

        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Candidate not found with id : " + candidateId));

        candidateRepository.delete(candidate);
    }
    @Override
    public List<CandidateResponse> getCandidatesBySkill(String skill) {

        return candidateRepository.findBySkillsContainingIgnoreCase(skill)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    private Candidate getCurrentCandidateEntity() {

        Authentication authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with email : " + email));

        return candidateRepository.findByUser(user)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Candidate profile not found."));
    } 	
    @Override
    @Transactional(readOnly = true)
    public CandidateResponse getCurrentCandidate() {

        Candidate candidate = getCurrentCandidateEntity();

        return mapToResponse(candidate);
    }
    @Override
    public CandidateResponse updateCurrentCandidate(
            CandidateProfileRequest request) {

        Candidate candidate = getCurrentCandidateEntity();

        candidate.setDateOfBirth(request.getDateOfBirth());
        candidate.setGender(request.getGender());
        candidate.setAddress(request.getAddress());
        candidate.setCity(request.getCity());
        candidate.setState(request.getState());
        candidate.setCountry(request.getCountry());
        candidate.setPincode(request.getPincode());

        candidate.setExperience(request.getExperience());
        candidate.setCurrentCompany(request.getCurrentCompany());
        candidate.setCurrentDesignation(request.getCurrentDesignation());
        candidate.setHighestQualification(request.getHighestQualification());
        candidate.setSkills(request.getSkills());

        candidate.setResumePath(request.getResumePath());
        candidate.setLinkedinUrl(request.getLinkedinUrl());
        candidate.setGithubUrl(request.getGithubUrl());
        candidate.setPortfolioUrl(request.getPortfolioUrl());

        Candidate updatedCandidate = candidateRepository.save(candidate);

        return mapToResponse(updatedCandidate);
    }

    private CandidateResponse mapToResponse(Candidate candidate) {

        User user = candidate.getUser();

        CandidateResponse response = new CandidateResponse();

        response.setCandidateId(candidate.getCandidateId());
        response.setUserId(user.getUserId());
        response.setFullName(user.getFirstName() + " " + user.getLastName());
        response.setEmail(user.getEmail());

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

        response.setProfileCompletion(calculateProfileCompletion(candidate));

        return response;
    }

    private int calculateProfileCompletion(Candidate candidate) {

        int totalFields = 8;
        int completed = 0;

        User user = candidate.getUser();

        if (user.getFirstName() != null && !user.getFirstName().isBlank()) {
            completed++;
        }

        if (user.getLastName() != null && !user.getLastName().isBlank()) {
            completed++;
        }

        if (candidate.getAddress() != null && !candidate.getAddress().isBlank()) {
            completed++;
        }

        if (candidate.getHighestQualification() != null
                && !candidate.getHighestQualification().isBlank()) {
            completed++;
        }

        if (candidate.getSkills() != null
                && !candidate.getSkills().isBlank()) {
            completed++;
        }

        if (candidate.getExperience() != null) {
            completed++;
        }

        if (candidate.getResumePath() != null
                && !candidate.getResumePath().isBlank()) {
            completed++;
        }

        if (candidate.getLinkedinUrl() != null
                && !candidate.getLinkedinUrl().isBlank()) {
            completed++;
        }

        return (completed * 100) / totalFields;
    }
}