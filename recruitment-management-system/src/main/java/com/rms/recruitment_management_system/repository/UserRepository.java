package com.rms.recruitment_management_system.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.RoleType;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(RoleType role);

    List<User> findByEnabled(Boolean enabled);

    List<User> findByRoleAndEnabled(RoleType role, Boolean enabled);

    long countByRole(RoleType role);

    long countByEnabled(Boolean enabled);

}