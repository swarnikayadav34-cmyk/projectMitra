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
import com.projectmitra.enums.ApplicationStatus;
import static com.projectmitra.controller.CurrentUser.id;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applications;

    @GetMapping("/sent")
    public PagedModel<ApplicationView> sent(@AuthenticationPrincipal Jwt jwt, @PageableDefault(sort = "id") Pageable pageable) {
        return new PagedModel<>(applications.sent(id(jwt), pageable));
    }

    @GetMapping("/received")
    public PagedModel<ApplicationView> received(@AuthenticationPrincipal Jwt jwt, @PageableDefault(sort = "id") Pageable pageable) {
        return new PagedModel<>(applications.received(id(jwt), pageable));
    }

    @PutMapping("/{applicationId}/accept")
    public ApplicationView accept(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long applicationId) {
        return applications.decide(applicationId, id(jwt), ApplicationStatus.ACCEPTED);
    }

    @PutMapping("/{applicationId}/reject")
    public ApplicationView reject(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long applicationId) {
        return applications.decide(applicationId, id(jwt), ApplicationStatus.REJECTED);
    }

    @PutMapping("/{applicationId}/cancel")
    public ApplicationView cancel(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long applicationId) {
        return applications.decide(applicationId, id(jwt), ApplicationStatus.CANCELLED);
    }
}
