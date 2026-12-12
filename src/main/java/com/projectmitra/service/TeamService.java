package com.projectmitra.service;

import com.projectmitra.dto.Api.*;
import com.projectmitra.entity.*;
import com.projectmitra.enums.*;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TeamService {
    private final TeamRepository teams;
    private final TaskRepository tasks;
    private final UserRepository users;
    private final ProjectService projects;
    private final NotificationService notifications;

    @Transactional
    public TeamView create(long projectId, long actor, TeamInput input) {
        var project = projects.lock(projectId);
        ProjectService.requireOwner(project, actor);
        if (!project.getTeams().isEmpty()) throw ApiException.conflict("Project already has a team");
        return view(createTeam(project, input.name().strip()));
    }

    public Page<TeamView> myTeams(long actor, Pageable pageable) {
        return teams.findMyTeams(actor, pageable).map(this::view);
    }

    public TeamView get(long id, long actor) {
        var team = find(id);
        requireAccess(team, actor);
        return view(team);
    }

    @Transactional(isolation = org.springframework.transaction.annotation.Isolation.READ_COMMITTED)
    public TeamView add(long id, long actor, long studentId) {
        var team = lockedTeam(id, actor);
        var student = users.findById(studentId).filter(user -> user.getRole() == Role.STUDENT)
            .orElseThrow(() -> ApiException.missing("Student"));
        addMember(team, student);
        return view(team);
    }

    @Transactional(isolation = org.springframework.transaction.annotation.Isolation.READ_COMMITTED)
    public void remove(long id, long actor, long studentId) {
        var team = lockedTeam(id, actor);
        if (!team.getMembers().removeIf(member -> member.getStudent().getId() == studentId)) {
            throw ApiException.missing("Team member");
        }
        team.getTasks().removeIf(task -> task.getAssignee().getId() == studentId
            && task.getStatus() != TaskStatus.DONE);
    }

    @Transactional(isolation = org.springframework.transaction.annotation.Isolation.READ_COMMITTED)
    public TaskView assign(long id, long actor, TaskInput input) {
        var team = lockedTeam(id, actor);
        long assigneeId = input.assigneeId();
        if (!hasAccess(team, assigneeId)) throw ApiException.invalid("Assignee must belong to the team");
        var task = new Task();
        task.setTeam(team);
        task.setAssignee(users.getReferenceById(assigneeId));
        task.setTitle(input.title().strip());
        task.setDescription(input.description());
        tasks.save(task);
        notifications.send(task.getAssignee(), team.getProject().getId(), NotificationType.TASK_ASSIGNED,
            "Task assigned: " + task.getTitle());
        return taskView(task);
    }

    public java.util.List<TaskView> tasks(long id, long actor) {
        var team = find(id);
        requireAccess(team, actor);
        return team.getTasks().stream().map(this::taskView).toList();
    }

    @Transactional(isolation = org.springframework.transaction.annotation.Isolation.READ_COMMITTED)
    public TaskView updateTask(long id, long taskId, long actor, StatusInput input) {
        long projectId = projectId(id);
        projects.lock(projectId);
        var team = find(id);
        requireAccess(team, actor);
        var task = tasks.findByIdAndTeamId(taskId, id).orElseThrow(() -> ApiException.missing("Task"));
        if (team.getProject().getOwner().getId() != actor && task.getAssignee().getId() != actor) {
            throw ApiException.forbidden();
        }
        task.setStatus(input.status());
        return taskView(task);
    }

    void admit(Project project, User student) {
        var team = project.getTeams().isEmpty() ? createTeam(project, "Project team") : project.getTeams().getFirst();
        addMember(team, student);
    }

    boolean isMember(Project project, long studentId) {
        return project.getTeams().stream().anyMatch(team -> hasAccess(team, studentId));
    }

    private Team createTeam(Project project, String name) {
        var team = new Team();
        team.setProject(project);
        team.setName(name);
        project.getTeams().add(team);
        return teams.save(team);
    }

    private void addMember(Team team, User student) {
        var project = team.getProject();
        if (hasAccess(team, student.getId())) throw ApiException.conflict("Student already belongs to the team");
        if (team.getMembers().size() >= project.getAvailablePositions()) {
            throw ApiException.conflict("Team is full");
        }
        var member = new TeamMember();
        member.setTeam(team);
        member.setStudent(student);
        team.getMembers().add(member);
        notifications.send(student, project.getId(), NotificationType.TEAM_MEMBER_ADDED,
            "You joined the team for " + project.getTitle());
    }

    private long projectId(long teamId) {
        return teams.findProjectId(teamId).orElseThrow(() -> ApiException.missing("Team"));
    }

    private Team lockedTeam(long id, long actor) {
        var project = projects.lock(projectId(id));
        ProjectService.requireOwner(project, actor);
        return find(id);
    }

    private Team find(long id) {
        return teams.findById(id).orElseThrow(() -> ApiException.missing("Team"));
    }

    private void requireAccess(Team team, long actor) {
        if (!hasAccess(team, actor)) throw ApiException.forbidden();
    }

    private boolean hasAccess(Team team, long actor) {
        return team.getProject().getOwner().getId() == actor
            || team.getMembers().stream().anyMatch(member -> member.getStudent().getId() == actor);
    }

    private TeamView view(Team team) {
        var members = team.getMembers().stream().map(member -> new Member(member.getStudent().getId(),
            member.getStudent().getName(), member.getCreatedAt())).toList();
        return new TeamView(team.getId(), team.getProject().getId(), team.getProject().getOwner().getId(),
            team.getName(), members);
    }

    private TaskView taskView(Task task) {
        return new TaskView(task.getId(), task.getTeam().getId(), task.getAssignee().getId(),
            task.getTitle(), task.getDescription(), task.getStatus(), task.getCreatedAt());
    }
}
