package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.OfferRequest;
import com.rms.recruitment_management_system.dto.OfferResponse;

public interface OfferService {

    OfferResponse createOffer(OfferRequest request);

    List<OfferResponse> getAllOffers();

    OfferResponse getOfferById(Long offerId);

    OfferResponse updateOffer(Long offerId, OfferRequest request);

    void deleteOffer(Long offerId);

    List<OfferResponse> getCurrentCandidateOffers();

    OfferResponse acceptOffer(Long offerId);

    OfferResponse rejectOffer(Long offerId);

}