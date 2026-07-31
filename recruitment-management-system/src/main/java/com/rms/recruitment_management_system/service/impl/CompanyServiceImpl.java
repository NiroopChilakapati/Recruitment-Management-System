package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.rms.recruitment_management_system.dto.CompanyRequest;
import com.rms.recruitment_management_system.dto.CompanyResponse;
import com.rms.recruitment_management_system.entity.Company;
import com.rms.recruitment_management_system.exception.BadRequestException;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.CompanyRepository;
import com.rms.recruitment_management_system.service.CompanyService;

@Service
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyServiceImpl(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    @Override
    public CompanyResponse createCompany(CompanyRequest request) {

        if (companyRepository.existsByCompanyName(request.getCompanyName())) {
            throw new BadRequestException("Company name already exists.");
        }

        if (companyRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Company email already exists.");
        }

        Company company = new Company();

        company.setCompanyName(request.getCompanyName());
        company.setIndustry(request.getIndustry());
        company.setWebsite(request.getWebsite());
        company.setEmail(request.getEmail());
        company.setPhoneNumber(request.getPhoneNumber());
        company.setLocation(request.getLocation());
        company.setDescription(request.getDescription());
        company.setLogoUrl(request.getLogoUrl());

        Company savedCompany = companyRepository.save(company);

        return mapToResponse(savedCompany);
    }

    @Override
    public List<CompanyResponse> getAllCompanies() {

        return companyRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CompanyResponse getCompanyById(Long id) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Company not found with id: " + id));

        return mapToResponse(company);
    }

    @Override
    public CompanyResponse updateCompany(Long id, CompanyRequest request) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Company not found with id: " + id));

        company.setCompanyName(request.getCompanyName());
        company.setIndustry(request.getIndustry());
        company.setWebsite(request.getWebsite());
        company.setEmail(request.getEmail());
        company.setPhoneNumber(request.getPhoneNumber());
        company.setLocation(request.getLocation());
        company.setDescription(request.getDescription());
        company.setLogoUrl(request.getLogoUrl());

        Company updatedCompany = companyRepository.save(company);

        return mapToResponse(updatedCompany);
    }

    @Override
    public void deleteCompany(Long id) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Company not found with id: " + id));

        companyRepository.delete(company);
    }

    private CompanyResponse mapToResponse(Company company) {

        return new CompanyResponse(
                company.getCompanyId(),
                company.getCompanyName(),
                company.getIndustry(),
                company.getDescription(),
                company.getWebsite(),
                company.getEmail(),
                company.getPhoneNumber(),
                company.getLocation(),
                company.getLogoUrl());
    }
}