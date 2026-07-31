package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.JobRequest;
import com.rms.recruitment_management_system.dto.JobResponse;

public interface JobService {

    JobResponse createJob(JobRequest request);

    List<JobResponse> getAllJobs();

    JobResponse getJobById(Long jobId);

    JobResponse updateJob(Long jobId, JobRequest request);

    void deleteJob(Long jobId);

    List<JobResponse> getActiveJobs();

    List<JobResponse> getJobsByLocation(String location);

}