package com.projectmitra.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.Instant;
import com.projectmitra.enums.*;

@Entity
@Getter
@Setter
@Table(name = "team_tasks")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "team_id", nullable = false)
    private Team team;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "assignee_id", nullable = false)
    private User assignee;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = true, length = 2000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 255)
    private TaskStatus status = TaskStatus.TODO;

    @Column(nullable = false, length = 255)
    private Instant createdAt = Instant.now();
}
