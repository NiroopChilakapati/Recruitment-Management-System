package com.rms.recruitment_management_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rms.recruitment_management_system.entity.Notification;
import com.rms.recruitment_management_system.entity.User;
import com.rms.recruitment_management_system.enums.NotificationType;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByUser(User user);

    List<Notification> findByUserAndIsRead(User user, Boolean isRead);

    List<Notification> findByUserAndNotificationType(User user, NotificationType notificationType);

    long countByUser(User user);

    long countByUserAndIsRead(User user, Boolean isRead);

}