package com.rms.recruitment_management_system.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.rms.recruitment_management_system.dto.UserResponse;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.RoleType;
import com.rms.recruitment_management_system.exception.ResourceNotFoundException;
import com.rms.recruitment_management_system.repository.CandidateRepository;
import com.rms.recruitment_management_system.repository.UserRepository;
import com.rms.recruitment_management_system.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final CandidateRepository candidateRepository;

    public UserServiceImpl(UserRepository userRepository,
                           CandidateRepository candidateRepository) {
        this.userRepository = userRepository;
        this.candidateRepository = candidateRepository;
    }

    @Override
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponse getUserById(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id : " + userId));

        return mapToResponse(user);
    }

    @Override
    public List<UserResponse> getUsersByRole(RoleType role) {

        return userRepository.findByRole(role)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserResponse> getCandidateUsers() {

        return userRepository.findByRole(RoleType.CANDIDATE)
                .stream()
                .filter(user -> !candidateRepository.existsByUser(user))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private UserResponse mapToResponse(User user) {

        UserResponse response = new UserResponse();

        response.setUserId(user.getUserId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setRole(user.getRole());
        response.setEnabled(user.getEnabled());

        return response;
    }

}