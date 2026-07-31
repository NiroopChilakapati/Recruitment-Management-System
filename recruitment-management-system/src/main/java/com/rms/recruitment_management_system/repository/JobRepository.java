package com.rms.recruitment_management_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Company;
import com.rms.recruitment_management_system.entity.Job;
import com.rms.recruitment_management_system.enums.JobType;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByActiveTrue();

    List<Job> findByActiveFalse();

    List<Job> findByLocationIgnoreCase(String location);

    List<Job> findByJobType(JobType jobType);

    List<Job> findByCompany(Company company);

    List<Job> findByCompanyAndActiveTrue(Company company);


    long countByActiveTrue();

    long countByActiveFalse();

    long countByJobType(JobType jobType);

}