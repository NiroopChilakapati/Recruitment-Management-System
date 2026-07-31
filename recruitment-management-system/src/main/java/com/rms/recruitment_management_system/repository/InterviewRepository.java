package com.rms.recruitment_management_system.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Application;
import com.rms.recruitment_management_system.entity.Interview;
import com.rms.recruitment_management_system.enums.InterviewStatus;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByApplication(Application application);

    List<Interview> findByStatus(InterviewStatus status);

    List<Interview> findByApplicationAndStatus(Application application, InterviewStatus status);

    List<Interview> findByInterviewDateBetween(LocalDateTime startDate, LocalDateTime endDate);

    long countByStatus(InterviewStatus status);

    long countByApplication(Application application);

}