package com.rms.recruitment_management_system.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Offer;

@Repository
public interface OfferRepository extends JpaRepository<Offer, Long> {

    Optional<Offer> findByApplication(Application application);

    List<Offer> findByApplicationCandidateCandidateId(Long candidateId);

}