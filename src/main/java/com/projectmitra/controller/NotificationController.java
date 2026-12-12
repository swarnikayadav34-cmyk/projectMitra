package com.projectmitra.controller;

import com.projectmitra.dto.Api.*;
import com.projectmitra.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.web.PagedModel;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import static com.projectmitra.controller.CurrentUser.id;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService notifications;

    @GetMapping
    public PagedModel<Notice> list(@AuthenticationPrincipal Jwt jwt, @PageableDefault(sort = "id", direction = Sort.Direction.DESC)
                                   Pageable pageable) {
        return new PagedModel<>(notifications.list(id(jwt), pageable));
    }

    @PutMapping("/{notificationId}/read")
    public Notice read(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long notificationId) {
        return notifications.markRead(notificationId, id(jwt));
    }
}
