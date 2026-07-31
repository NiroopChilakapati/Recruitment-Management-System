package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.rms.recruitment_management_system.dto.OfferRequest;
import com.rms.recruitment_management_system.dto.OfferResponse;
import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.Offer;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.OfferStatus;
import com.rms.recruitment_management_system.repository.ApplicationRepository;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.OfferRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.OfferService;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class OfferServiceImpl implements OfferService {
    private final OfferRepository offerRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final CandidateRepository candidateRepository;

    public OfferServiceImpl(
            OfferRepository offerRepository,
            ApplicationRepository applicationRepository,
            UserRepository userRepository,
            CandidateRepository candidateRepository) {

        this.offerRepository = offerRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.candidateRepository = candidateRepository;
    }
    private OfferResponse mapToResponse(Offer offer) {

        OfferResponse response = new OfferResponse();

        response.setOfferId(offer.getOfferId());

        response.setApplicationId(
                offer.getApplication().getApplicationId());

        response.setJobTitle(
                offer.getApplication().getJob().getJobTitle());

        response.setCompanyName(
                offer.getApplication().getJob().getCompany().getCompanyName());

        response.setOfferedSalary(
                offer.getOfferedSalary());

        response.setJoiningDate(
                offer.getJoiningDate());

        response.setOfferLetterPath(
                offer.getOfferLetterPath());

        response.setStatus(
                offer.getStatus());

        response.setCreatedAt(
                offer.getCreatedAt());

        return response;
    }

    @Override
    public OfferResponse createOffer(OfferRequest request) {

    	Application application = applicationRepository
    	        .findByIdWithDetails(request.getApplicationId())
    	        .orElseThrow(() -> new RuntimeException("Application not found."));
        if (offerRepository.findByApplication(application).isPresent()) {
            throw new RuntimeException("Offer already exists for this application.");
        }

        Offer offer = new Offer();

        offer.setApplication(application);
        offer.setOfferedSalary(request.getOfferedSalary());
        offer.setJoiningDate(request.getJoiningDate());
        offer.setOfferLetterPath(request.getOfferLetterPath());
        offer.setStatus(OfferStatus.PENDING);

        return mapToResponse(offerRepository.save(offer));
    }
    @Override
    public List<OfferResponse> getAllOffers() {

        return offerRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OfferResponse getOfferById(Long offerId) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found."));

        return mapToResponse(offer);
    }

    @Override
    public OfferResponse updateOffer(Long offerId, OfferRequest request) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found."));

        Application application = applicationRepository
                .findByIdWithDetails(request.getApplicationId())
                .orElseThrow(() -> new RuntimeException("Application not found."));
        offer.setApplication(application);
        offer.setOfferedSalary(request.getOfferedSalary());
        offer.setJoiningDate(request.getJoiningDate());
        offer.setOfferLetterPath(request.getOfferLetterPath());

        return mapToResponse(offerRepository.save(offer));
    }

    @Override
    public void deleteOffer(Long offerId) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found."));

        offerRepository.delete(offer);
    }
    @Override
    public List<OfferResponse> getCurrentCandidateOffers() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found."));

        Candidate candidate = candidateRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Candidate profile not found."));

        return offerRepository.findByApplicationCandidateCandidateId(candidate.getCandidateId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OfferResponse acceptOffer(Long offerId) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found."));

        offer.setStatus(OfferStatus.ACCEPTED);

        return mapToResponse(offerRepository.save(offer));
    }

    @Override
    public OfferResponse rejectOffer(Long offerId) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found."));

        offer.setStatus(OfferStatus.REJECTED);

        return mapToResponse(offerRepository.save(offer));
    }

}