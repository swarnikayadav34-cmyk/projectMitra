package com.projectmitra.service;

import com.projectmitra.dto.Api.*;
import com.projectmitra.entity.*;
import com.projectmitra.exception.ApiException;
import com.projectmitra.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.projectmitra.service.AuthService.normalize;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StudentService {
    private final UserRepository users;
    private final StudentProfileRepository profiles;
    private final SkillService skills;

    public Page<Student> search(String query, String skill, Pageable pageable) {
        return profiles.search(normalize(query), normalize(skill), pageable).map(StudentService::view);
    }

    public Student get(long id) {
        return view(profile(id));
    }

    @Transactional
    public Student upsert(long id, ProfileInput input) {
        var user = lockStudent(id);
        var profile = profiles.findByStudentId(id).orElseGet(() -> {
            var created = new StudentProfile();
            created.setStudent(user);
            return created;
        });
        profile.setBio(input.bio());
        profile.setGithubUrl(input.githubUrl());
        profile.setLinkedinUrl(input.linkedinUrl());
        return view(profiles.save(profile));
    }

    @Transactional
    public Student addSkill(long id, SkillInput input) {
        lockStudent(id);
        var profile = profile(id);
        String name = normalize(input.name());
        if (profile.getSkills().stream().noneMatch(link -> link.getSkill().getName().equals(name))) {
            var link = new StudentSkill();
            link.setProfile(profile);
            link.setSkill(skills.resolve(name));
            profile.getSkills().add(link);
        }
        return view(profile);
    }

    @Transactional
    public void removeSkill(long id, String skill) {
        lockStudent(id);
        if (!profile(id).getSkills().removeIf(link -> link.getSkill().getName().equals(normalize(skill)))) {
            throw ApiException.missing("Student skill");
        }
    }

    private User lockStudent(long id) {
        return users.lockById(id).orElseThrow(() -> ApiException.missing("Student"));
    }

    private StudentProfile profile(long id) {
        return profiles.findByStudentId(id).orElseThrow(() -> ApiException.missing("Student profile"));
    }

    static Student view(StudentProfile profile) {
        return new Student(profile.getStudent().getId(), profile.getStudent().getName(),
            profile.getBio(), profile.getGithubUrl(), profile.getLinkedinUrl(),
            profile.getSkills().stream().map(link -> link.getSkill().getName()).sorted().toList());
    }
}
