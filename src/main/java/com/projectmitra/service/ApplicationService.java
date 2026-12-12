package com.projectmitra.service;

import com.projectmitra.dto.Api.*;
import com.projectmitra.entity.Application;
import com.projectmitra.enums.*;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.*;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ApplicationService {
    private final ApplicationRepository applications;
    private final UserRepository users;
    private final ProjectService projects;
    private final TeamService teams;
    private final NotificationService notifications;

    @Transactional
    public ApplicationView apply(long projectId, long actor, Apply input) {
        var project = projects.lock(projectId);
        if (project.getOwner().getId() == actor) throw ApiException.conflict("You own this project");
        if (teams.isMember(project, actor)) throw ApiException.conflict("You already belong to the team");
        if (applications.findByProjectIdAndStudentId(projectId, actor).isPresent()) {
            throw ApiException.conflict("You have already applied to this project");
        }
        if (ProjectService.memberCount(project) >= project.getAvailablePositions()) {
            throw ApiException.conflict("Team is full");
        }
        var application = new Application();
        application.setProject(project);
        application.setStudent(users.getReferenceById(actor));
        application.setMessage(input.message());
        notifications.send(project.getOwner(), projectId, NotificationType.APPLICATION_RECEIVED,
            application.getStudent().getName() + " applied to " + project.getTitle());
        return view(applications.save(application));
    }

    public Page<ApplicationView> sent(long actor, Pageable pageable) {
        return applications.findByStudentId(actor, pageable).map(this::view);
    }

    public Page<ApplicationView> received(long actor, Pageable pageable) {
        return applications.findByProjectOwnerId(actor, pageable).map(this::view);
    }

    @Transactional(isolation = Isolation.READ_COMMITTED)
    public ApplicationView decide(long id, long actor, ApplicationStatus status) {
        long projectId = applications.findProjectId(id).orElseThrow(() -> ApiException.missing("Application"));
        var project = projects.lock(projectId);
        var application = applications.lockById(id).orElseThrow(() -> ApiException.missing("Application"));
        if (status == ApplicationStatus.CANCELLED) {
            if (application.getStudent().getId() != actor) throw ApiException.forbidden();
        } else {
            ProjectService.requireOwner(project, actor);
        }
        if (application.getStatus() != ApplicationStatus.PENDING) {
            throw ApiException.conflict("Only pending applications can be changed");
        }
        if (status == ApplicationStatus.ACCEPTED && !teams.isMember(project, application.getStudent().getId())) {
            teams.admit(project, application.getStudent());
        }
        application.setStatus(status);
        if (status != ApplicationStatus.CANCELLED) {
            var type = status == ApplicationStatus.ACCEPTED
                ? NotificationType.APPLICATION_ACCEPTED : NotificationType.APPLICATION_REJECTED;
            notifications.send(application.getStudent(), projectId, type,
                "Your application to " + project.getTitle() + " was " + status.name().toLowerCase(java.util.Locale.ROOT));
        }
        return view(application);
    }

    private ApplicationView view(Application application) {
        return new ApplicationView(application.getId(), application.getProject().getId(),
            application.getStudent().getId(), application.getStudent().getName(),
            application.getMessage(), application.getStatus(), application.getCreatedAt());
    }
}
