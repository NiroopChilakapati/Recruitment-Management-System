package com.rms.recruitment_management_system.dto;

public class CompanyResponse {

    private Long id;
    private String companyName;
    private String industry;
    private String description;
    private String website;
    private String email;
    private String phoneNumber;
    private String location;
    private String logoUrl;

    public CompanyResponse() {
    }

    public CompanyResponse(
            Long id,
            String companyName,
            String industry,
            String description,
            String website,
            String email,
            String phoneNumber,
            String location,
            String logoUrl) {

        this.id = id;
        this.companyName = companyName;
        this.industry = industry;
        this.description = description;
        this.website = website;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.location = location;
        this.logoUrl = logoUrl;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }
}