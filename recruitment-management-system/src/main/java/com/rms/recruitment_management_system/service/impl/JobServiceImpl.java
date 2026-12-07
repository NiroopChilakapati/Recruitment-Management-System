
package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rms.recruitment_management_system.dto.JobRequest;
import com.rms.recruitment_management_system.dto.JobResponse;
import com.rms.recruitment_management_system.entity.Company;
import com.rms.recruitment_management_system.entity.Job;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.CompanyRepository;
import com.rms.recruitment_management_system.repository.JobRepository;
import com.rms.recruitment_management_system.service.JobService;

@Service
@Transactional
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;

    public JobServiceImpl(JobRepository jobRepository,
                          CompanyRepository companyRepository) {
        this.jobRepository = jobRepository;
        this.companyRepository = companyRepository;
    }

    @Override
    public JobResponse createJob(JobRequest request) {

        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Company not found with id : " + request.getCompanyId()));

        Job job = new Job();

        job.setJobTitle(request.getJobTitle());
        job.setJobDescription(request.getJobDescription());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setExperienceRequired(request.getExperienceRequired());
        job.setSalary(request.getSalary());
        job.setLocation(request.getLocation());
        job.setJobType(request.getJobType());
        job.setVacancies(request.getVacancies());
        job.setApplicationDeadline(request.getApplicationDeadline());
        job.setActive(request.getActive());
        job.setCompany(company);

        Job savedJob = jobRepository.save(job);

        return mapToResponse(savedJob);
    }

    @Override
    @Transactional(readOnly = true)
    public List<JobResponse> getAllJobs() {

        return jobRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public JobResponse getJobById(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id : " + jobId));

        return mapToResponse(job);
    }

    @Override
    public JobResponse updateJob(Long jobId, JobRequest request) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id : " + jobId));

        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Company not found with id : " + request.getCompanyId()));

        job.setJobTitle(request.getJobTitle());
        job.setJobDescription(request.getJobDescription());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setExperienceRequired(request.getExperienceRequired());
        job.setSalary(request.getSalary());
        job.setLocation(request.getLocation());
        job.setJobType(request.getJobType());
        job.setVacancies(request.getVacancies());
        job.setApplicationDeadline(request.getApplicationDeadline());
        job.setActive(request.getActive());
        job.setCompany(company);

        Job updatedJob = jobRepository.save(job);

        return mapToResponse(updatedJob);
    }

    @Override
    public void deleteJob(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found with id : " + jobId));

        jobRepository.delete(job);
    }

    @Override
    @Transactional(readOnly = true)
    public List<JobResponse> getActiveJobs() {

        return jobRepository.findByActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<JobResponse> getJobsByLocation(String location) {

        return jobRepository.findByLocationIgnoreCase(location)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private JobResponse mapToResponse(Job job) {

        return new JobResponse(
                job.getJobId(),
                job.getJobTitle(),
                job.getJobDescription(),
                job.getRequiredSkills(),
                job.getExperienceRequired(),
                job.getSalary(),
                job.getLocation(),
                job.getJobType(),
                job.getVacancies(),
                job.getApplicationDeadline(),
                job.getActive(),
                job.getCreatedAt(),
                job.getCompany().getCompanyId(),
                job.getCompany().getCompanyName());
    }
}
