package com.rms.recruitment_management_system.service;

import java.util.List;

import com.rms.recruitment_management_system.dto.NotificationRequest;
import com.rms.recruitment_management_system.dto.NotificationResponse;
import com.rms.recruitment_management_system.enums.NotificationType;

public interface NotificationService {

    NotificationResponse createNotification(NotificationRequest request);

    NotificationResponse getNotificationById(Long notificationId);

    List<NotificationResponse> getAllNotifications();

    List<NotificationResponse> getNotificationsByUser(Long userId);

    List<NotificationResponse> getUnreadNotifications(Long userId);

    List<NotificationResponse> getNotificationsByType(
            Long userId,
            NotificationType notificationType);

    NotificationResponse markAsRead(Long notificationId);

    void deleteNotification(Long notificationId);

}