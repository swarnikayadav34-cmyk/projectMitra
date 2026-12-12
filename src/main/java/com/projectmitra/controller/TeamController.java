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
@RequestMapping("/api/teams")
@RequiredArgsConstructor
public class TeamController {
    private final TeamService teams;

    @GetMapping("/my")
    public PagedModel<TeamView> mine(@AuthenticationPrincipal Jwt jwt, @PageableDefault(sort = "id") Pageable pageable) {
        return new PagedModel<>(teams.myTeams(id(jwt), pageable));
    }

    @GetMapping("/{teamId}")
    public TeamView get(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId) {
        return teams.get(teamId, id(jwt));
    }

    @GetMapping("/{teamId}/members")
    public java.util.List<Member> members(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId) {
        return teams.get(teamId, id(jwt)).members();
    }

    @PostMapping("/{teamId}/members")
    public TeamView add(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId,
                        @Valid @RequestBody MemberInput input) {
        return teams.add(teamId, id(jwt), input.studentId());
    }

    @DeleteMapping("/{teamId}/members/{studentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId, @PathVariable @Positive long studentId) {
        teams.remove(teamId, id(jwt), studentId);
    }

    @GetMapping("/{teamId}/tasks")
    public java.util.List<TaskView> tasks(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId) {
        return teams.tasks(teamId, id(jwt));
    }

    @PostMapping("/{teamId}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public TaskView assign(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId,
                           @Valid @RequestBody TaskInput input) {
        return teams.assign(teamId, id(jwt), input);
    }

    @PutMapping("/{teamId}/tasks/{taskId}/status")
    public TaskView updateTask(@AuthenticationPrincipal Jwt jwt, @PathVariable @Positive long teamId,
                               @PathVariable @Positive long taskId, @Valid @RequestBody StatusInput input) {
        return teams.updateTask(teamId, taskId, id(jwt), input);
    }
}
