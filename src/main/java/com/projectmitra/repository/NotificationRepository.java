package com.projectmitra.repository;

import com.projectmitra.entity.Notification;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    Page<Notification> findByRecipientId(long id, Pageable pageable);
    Optional<Notification> findByIdAndRecipientId(long id, long recipientId);
}
