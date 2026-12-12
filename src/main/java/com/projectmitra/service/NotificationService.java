package com.projectmitra.service;

import com.projectmitra.dto.Api.Notice;
import com.projectmitra.entity.Notification;
import com.projectmitra.entity.User;
import com.projectmitra.enums.NotificationType;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class NotificationService {
    private final NotificationRepository notifications;

    public Page<Notice> list(long actor, Pageable pageable) {
        return notifications.findByRecipientId(actor, pageable).map(this::view);
    }

    @Transactional
    public Notice markRead(long id, long actor) {
        var notice = notifications.findByIdAndRecipientId(id, actor)
            .orElseThrow(() -> ApiException.missing("Notification"));
        notice.setSeen(true);
        return view(notice);
    }

    void send(User recipient, long projectId, NotificationType type, String message) {
        var notification = new Notification();
        notification.setRecipient(recipient);
        notification.setProjectId(projectId);
        notification.setType(type);
        notification.setMessage(message);
        notifications.save(notification);
    }

    private Notice view(Notification notice) {
        return new Notice(notice.getId(), notice.getProjectId(), notice.getType(),
            notice.getMessage(), notice.isSeen(), notice.getCreatedAt());
    }
}
