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
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {
    private final StudentService students;
    private final RecommendationService recommendations;

    @GetMapping
    public PagedModel<Student> search(@RequestParam(defaultValue = "") @Size(max = 100) String q,
                                      @RequestParam(defaultValue = "") @Size(max = 80) String skill,
                                      @PageableDefault(sort = "id") Pageable pageable) {
        return new PagedModel<>(students.search(q, skill, pageable));
    }

    @GetMapping("/{studentId}")
    public Student get(@PathVariable @Positive long studentId) {
        return students.get(studentId);
    }

    @PutMapping("/profile")
    public Student upsert(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody ProfileInput input) {
        return students.upsert(id(jwt), input);
    }

    @PostMapping("/profile/skills")
    public Student addSkill(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody SkillInput input) {
        return students.addSkill(id(jwt), input);
    }

    @DeleteMapping("/profile/skills")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeSkill(@AuthenticationPrincipal Jwt jwt, @RequestParam @NotBlank @Size(max = 80) String name) {
        students.removeSkill(id(jwt), name);
    }

    @GetMapping("/recommended")
    public java.util.List<Match> recommended(@AuthenticationPrincipal Jwt jwt, @RequestParam @Positive long projectId,
                                             @RequestParam(defaultValue = "20") @Min(1) @Max(100) int limit) {
        return recommendations.recommend(projectId, id(jwt), limit);
    }
}
