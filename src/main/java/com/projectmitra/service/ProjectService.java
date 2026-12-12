package com.projectmitra.service;

import com.projectmitra.dto.Api.*;
import com.projectmitra.entity.*;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.*;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.projectmitra.service.AuthService.normalize;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProjectService {
    private final ProjectRepository projects;
    private final UserRepository users;
    private final SkillService skills;

    public Page<ProjectView> search(String q, String domain, String technology, Pageable pageable) {
        return projects.search(normalize(q), normalize(domain), normalize(technology), pageable).map(this::view);
    }

    public ProjectView get(long id) {
        return view(find(id));
    }

    @Transactional
    public ProjectView create(long ownerId, ProjectInput input) {
        var project = new Project();
        project.setOwner(users.getReferenceById(ownerId));
        populate(project, input);
        return view(projects.save(project));
    }

    @Transactional
    public ProjectView update(long id, long actor, ProjectInput input) {
        var project = lock(id);
        requireOwner(project, actor);
        if (input.availablePositions() < memberCount(project)) {
            throw ApiException.conflict("Capacity cannot be lower than the current membership");
        }
        populate(project, input);
        return view(project);
    }

    @Transactional
    public void delete(long id, long actor) {
        var project = lock(id);
        requireOwner(project, actor);
        projects.delete(project);
    }

    Project find(long id) {
        return projects.findById(id).orElseThrow(() -> ApiException.missing("Project"));
    }

    Project lock(long id) {
        return projects.lockById(id).orElseThrow(() -> ApiException.missing("Project"));
    }

    static void requireOwner(Project project, long actor) {
        if (project.getOwner().getId() != actor) throw ApiException.forbidden();
    }

    static int memberCount(Project project) {
        return project.getTeams().isEmpty() ? 0 : project.getTeams().getFirst().getMembers().size();
    }

    static List<String> requiredSkills(Project project) {
        return project.getRequirements().stream().map(link -> link.getSkill().getName()).sorted().toList();
    }

    private void populate(Project project, ProjectInput input) {
        project.setTitle(input.title().strip());
        project.setDescription(input.description().strip());
        project.setDomain(input.domain().strip());
        project.setTechnology(input.technology().strip());
        project.setAvailablePositions(input.availablePositions());

        var names = input.requiredSkills().stream().map(AuthService::normalize).distinct().sorted().toList();
        var existing = requiredSkills(project);
        project.getRequirements().removeIf(link -> !names.contains(link.getSkill().getName()));
        for (String name : names) {
            if (!existing.contains(name)) {
                var link = new ProjectRequirement();
                link.setProject(project);
                link.setSkill(skills.resolve(name));
                project.getRequirements().add(link);
            }
        }
    }

    private ProjectView view(Project project) {
        int capacity = project.getAvailablePositions();
        return new ProjectView(project.getId(), project.getOwner().getId(), project.getTitle(),
            project.getDescription(), project.getDomain(), project.getTechnology(), capacity,
            capacity - memberCount(project), requiredSkills(project), project.getCreatedAt());
    }
}
