package com.projectmitra.service;

import com.projectmitra.dto.Api.Match;
import com.projectmitra.dto.Api.Student;
import java.util.HashSet;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class SkillMatcher {
    public Match score(Student student, List<String> required) {
        var skills = new HashSet<>(student.skills());
        var matched = required.stream().filter(skills::contains).toList();
        var missing = required.stream().filter(skill -> !skills.contains(skill)).toList();
        double percentage = required.isEmpty() ? 100.0 : 100.0 * matched.size() / required.size();
        return new Match(student, matched, missing, percentage);
    }
}
