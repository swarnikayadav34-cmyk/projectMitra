package com.projectmitra.service;

import com.projectmitra.dto.Api.Match;
import com.projectmitra.enums.Role;
import com.projectmitra.repository.StudentProfileRepository;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RecommendationService {
    private final ProjectService projects;
    private final StudentProfileRepository profiles;
    private final SkillMatcher matcher;

    @Transactional(readOnly = true)
    public List<Match> recommend(long projectId, long actor, int limit) {
        var project = projects.find(projectId);
        ProjectService.requireOwner(project, actor);
        var required = ProjectService.requiredSkills(project);
        var members = project.getTeams().stream().flatMap(team -> team.getMembers().stream())
            .map(member -> member.getStudent().getId()).collect(Collectors.toSet());
        return profiles.findDistinctByStudentRoleAndStudentIdNot(Role.STUDENT, actor).stream()
            .filter(profile -> !members.contains(profile.getStudent().getId()))
            .map(StudentService::view)
            .map(student -> matcher.score(student, required))
            .sorted(Comparator.comparingDouble(Match::matchPercentage).reversed()
                .thenComparingLong(match -> match.student().id()))
            .limit(limit).toList();
    }
}
