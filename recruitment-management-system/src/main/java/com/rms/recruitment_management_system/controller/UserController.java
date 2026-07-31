package com.rms.recruitment_management_system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.rms.recruitment_management_system.dto.UserResponse;
import com.rms.recruitment_management_system.enums.RoleType;
import com.rms.recruitment_management_system.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(
            @PathVariable Long id) {

        return ResponseEntity.ok(userService.getUserById(id));
    }

    @GetMapping("/role/{role}")
    public ResponseEntity<List<UserResponse>> getUsersByRole(
            @PathVariable RoleType role) {

        return ResponseEntity.ok(userService.getUsersByRole(role));
    }

    @GetMapping("/candidates")
    public ResponseEntity<List<UserResponse>> getCandidateUsers() {

        return ResponseEntity.ok(userService.getCandidateUsers());
    }

}