package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.CompanyRequest;
import com.rms.recruitment_management_system.dto.CompanyResponse;

public interface CompanyService {

    CompanyResponse createCompany(CompanyRequest request);

    List<CompanyResponse> getAllCompanies();

    CompanyResponse getCompanyById(Long id);

    CompanyResponse updateCompany(Long id, CompanyRequest request);

    void deleteCompany(Long id);

}