package com.rms.recruitment_management_system.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;

public class OfferRequest {

    @NotNull(message = "Application ID is required.")
    private Long applicationId;

    @NotNull(message = "Offered salary is required.")
    @DecimalMin(value = "0.0", inclusive = false, message = "Salary must be greater than zero.")
    private BigDecimal offeredSalary;

    @NotNull(message = "Joining date is required.")
    @Future(message = "Joining date must be in the future.")
    private LocalDate joiningDate;

    private String offerLetterPath;

    public OfferRequest() {
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public BigDecimal getOfferedSalary() {
        return offeredSalary;
    }

    public void setOfferedSalary(BigDecimal offeredSalary) {
        this.offeredSalary = offeredSalary;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }

    public String getOfferLetterPath() {
        return offerLetterPath;
    }

    public void setOfferLetterPath(String offerLetterPath) {
        this.offerLetterPath = offerLetterPath;
    }
}