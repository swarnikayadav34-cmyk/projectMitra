package com.projectmitra.service;

import com.projectmitra.entity.Skill;
import com.projectmitra.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SkillService {
    private final SkillRepository skills;

    Skill resolve(String name) {
        skills.ensureExists(name);
        return skills.findByName(name).orElseThrow();
    }
}
