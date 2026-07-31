package com.rms.recruitment_management_system.service;

import com.rms.recruitment_management_system.dto.AuthResponse;
import com.rms.recruitment_management_system.dto.LoginRequest;
import com.rms.recruitment_management_system.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

}