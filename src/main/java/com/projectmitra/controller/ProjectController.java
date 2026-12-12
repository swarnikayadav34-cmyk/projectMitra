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
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {
    private final ProjectService projects;
    private final ApplicationService applications;
    private final TeamService teams;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectView create(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody ProjectInput input) {
        return projects.create(id(jwt), input);
    }

    @GetMapping
    public PagedModel<ProjectView> search(@RequestParam(defaultValue = "") @Size(max = 150) String q,
                                          @RequestParam(defaultValue = "") @Size(max = 100) String domain,
                                          @RequestParam(defaultValue = "") @Size(max = 100) String technology,
                                          @PageableDefault(sort = "id") Pageable pageable) {
        return new PagedModel<>(projects.search(q, domain, technology, pageable));
    }

    @GetMapping("/{projectId}")
    public ProjectView get(@PathVariable @Positive long projectId) {
        return projects.get(projectId);
    }

    @PutMapping("/{projectId}")
    public ProjectView update(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long projectId,
                              @Valid @RequestBody ProjectInput input) {
        return projects.update(projectId, id(jwt), input);
    }

    @DeleteMapping("/{projectId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long projectId) {
        projects.delete(projectId, id(jwt));
    }

    @PostMapping("/{projectId}/apply")
    @ResponseStatus(HttpStatus.CREATED)
    public ApplicationView apply(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long projectId,
                                 @Valid @RequestBody Apply input) {
        return applications.apply(projectId, id(jwt), input);
    }

    @PostMapping("/{projectId}/team")
    @ResponseStatus(HttpStatus.CREATED)
    public TeamView createTeam(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long projectId,
                               @Valid @RequestBody TeamInput input) {
        return teams.create(projectId, id(jwt), input);
    }
}
