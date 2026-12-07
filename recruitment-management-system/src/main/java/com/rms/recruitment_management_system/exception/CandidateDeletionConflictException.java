
package com.rms.recruitment_management_system.exception;

public class CandidateDeletionConflictException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public CandidateDeletionConflictException(String message) {
        super(message);
    }
}
