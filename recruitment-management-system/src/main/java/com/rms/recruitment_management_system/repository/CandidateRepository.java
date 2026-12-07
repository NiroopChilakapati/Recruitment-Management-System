
package com.rms.recruitment_management_system.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Candidate;
import com.rms.recruitment_management_system.entity.User;

@Repository
public interface CandidateRepository extends JpaRepository<Candidate, Long> {

    Optional<Candidate> findByUser(User user);

    boolean existsByUser(User user);

    List<Candidate> findBySkillsContainingIgnoreCase(String skill);

    @Query("""
            SELECT c
            FROM Candidate c
            JOIN FETCH c.user
            ORDER BY c.candidateId DESC
            """)
    List<Candidate> findAllWithUser();

    @Query("""
            SELECT c
            FROM Candidate c
            JOIN FETCH c.user
            WHERE c.candidateId = :candidateId
            """)
    Optional<Candidate> findByIdWithUser(
            @Param("candidateId") Long candidateId);
}
