package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.UserResponse;
import com.rms.recruitment_management_system.enums.RoleType;

public interface UserService {

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long userId);

    List<UserResponse> getUsersByRole(RoleType role);

    List<UserResponse> getCandidateUsers();

}