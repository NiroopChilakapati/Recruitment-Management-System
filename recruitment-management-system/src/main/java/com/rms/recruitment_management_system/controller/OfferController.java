package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.rms.recruitment_management_system.dto.OfferRequest;
import com.rms.recruitment_management_system.dto.OfferResponse;
import com.rms.recruitment_management_system.service.OfferService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/offers")
@Validated
public class OfferController {

    private final OfferService offerService;

    public OfferController(OfferService offerService) {
        this.offerService = offerService;
    }

    @PostMapping
    public ResponseEntity<OfferResponse> createOffer(
            @Valid @RequestBody OfferRequest request) {

        return new ResponseEntity<>(
                offerService.createOffer(request),
                HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<OfferResponse>> getAllOffers() {

        return ResponseEntity.ok(offerService.getAllOffers());
    }

    @GetMapping("/{offerId}")
    public ResponseEntity<OfferResponse> getOfferById(
            @PathVariable Long offerId) {

        return ResponseEntity.ok(
                offerService.getOfferById(offerId));
    }

    @PutMapping("/{offerId}")
    public ResponseEntity<OfferResponse> updateOffer(
            @PathVariable Long offerId,
            @Valid @RequestBody OfferRequest request) {

        return ResponseEntity.ok(
                offerService.updateOffer(offerId, request));
    }

    @DeleteMapping("/{offerId}")
    public ResponseEntity<String> deleteOffer(
            @PathVariable Long offerId) {

        offerService.deleteOffer(offerId);

        return ResponseEntity.ok("Offer deleted successfully.");
    }


    @GetMapping("/me")
    public ResponseEntity<List<OfferResponse>> getCurrentCandidateOffers() {

        return ResponseEntity.ok(
                offerService.getCurrentCandidateOffers());
    }

    @PutMapping("/{offerId}/accept")
    public ResponseEntity<OfferResponse> acceptOffer(
            @PathVariable Long offerId) {

        return ResponseEntity.ok(
                offerService.acceptOffer(offerId));
    }

    @PutMapping("/{offerId}/reject")
    public ResponseEntity<OfferResponse> rejectOffer(
            @PathVariable Long offerId) {

        return ResponseEntity.ok(
                offerService.rejectOffer(offerId));
    }
}