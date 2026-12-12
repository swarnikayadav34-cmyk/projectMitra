package com.projectmitra.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;
import com.projectmitra.enums.*;

@Entity
@Getter
@Setter
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "recipient_id", nullable = false)
    private User recipient;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 255)
    private NotificationType type = NotificationType.APPLICATION_RECEIVED;

    @Column(nullable = false, length = 500)
    private String message;

    @Column(nullable = false, length = 255)
    private Long projectId;

    private boolean seen;

    @Column(nullable = false, length = 255)
    private Instant createdAt = Instant.now();
}
