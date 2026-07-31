package com.rms.recruitment_management_system.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.Job;
import com.rms.recruitment_management_system.enums.ApplicationStatus;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByCandidate(Candidate candidate);

    @Query("""
            SELECT a
            FROM Application a
            JOIN FETCH a.candidate c
            JOIN FETCH c.user
            JOIN FETCH a.job j
            JOIN FETCH j.company
            WHERE c = :candidate
            """)
    List<Application> findByCandidateWithDetails(
            @Param("candidate") Candidate candidate);

    @Query("""
            SELECT a
            FROM Application a
            JOIN FETCH a.candidate c
            JOIN FETCH c.user
            JOIN FETCH a.job j
            JOIN FETCH j.company
            WHERE a.applicationId = :id
            """)
    Optional<Application> findByIdWithDetails(
            @Param("id") Long id);

    List<Application> findByApplicationStatus(
            ApplicationStatus applicationStatus);

    List<Application> findByCandidateAndApplicationStatus(
            Candidate candidate,
            ApplicationStatus applicationStatus);

    List<Application> findByJob(Job job);

    List<Application> findByJobAndApplicationStatus(
            Job job,
            ApplicationStatus applicationStatus);

    Optional<Application> findByCandidateAndJob(
            Candidate candidate,
            Job job);

    boolean existsByCandidateAndJob(
            Candidate candidate,
            Job job);

    long countByJob(Job job);

    long countByCandidate(Candidate candidate);

    long countByApplicationStatus(
            ApplicationStatus applicationStatus);

    long countByJobAndApplicationStatus(
            Job job,
            ApplicationStatus applicationStatus);
}