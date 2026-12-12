package com.projectmitra.dto;

import com.projectmitra.enums.*;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.List;
import org.hibernate.validator.constraints.URL;

public final class Api {
    private Api() {}

    public record Register(@NotBlank @Size(max = 100) String name,
                           @NotBlank @Email @Size(max = 254) String email,
                           @NotBlank @Size(min = 8, max = 72) String password) {}
    public record Login(@NotBlank @Email @Size(max = 254) String email,
                        @NotBlank @Size(max = 72) String password) {}
    public record Account(long id, String name, String email, Role role) {}
    public record Token(String accessToken, String tokenType, long expiresIn) {}
    public record ProfileInput(@Size(max = 2000) String bio,
                               @URL(regexp = "(?i)https?://.+") @Size(max = 500) String githubUrl,
                               @URL(regexp = "(?i)https?://.+") @Size(max = 500) String linkedinUrl) {}
    public record Student(long id, String name, String bio, String githubUrl, String linkedinUrl,
                          List<String> skills) {}
    public record SkillInput(@NotBlank @Size(max = 80) String name) {}
    public record ProjectInput(@NotBlank @Size(max = 150) String title,
                               @NotBlank @Size(max = 5000) String description,
                               @NotBlank @Size(max = 100) String domain,
                               @NotBlank @Size(max = 100) String technology,
                               @Min(1) @Max(100) int availablePositions,
                               @NotNull @Size(max = 50) List<@NotBlank @Size(max = 80) String> requiredSkills) {}
    public record ProjectView(long id, long ownerId, String title, String description, String domain,
                              String technology, int capacity, int availablePositions,
                              List<String> requiredSkills, Instant createdAt) {}
    public record Match(Student student, List<String> matchedSkills, List<String> missingSkills,
                        double matchPercentage) {}
    public record Apply(@Size(max = 2000) String message) {}
    public record ApplicationView(long id, long projectId, long studentId, String studentName,
                                  String message, ApplicationStatus status, Instant createdAt) {}
    public record TeamInput(@NotBlank @Size(max = 120) String name) {}
    public record MemberInput(@NotNull @Positive Long studentId) {}
    public record Member(long studentId, String name, Instant joinedAt) {}
    public record TeamView(long id, long projectId, long ownerId, String name, List<Member> members) {}
    public record TaskInput(@NotNull @Positive Long assigneeId, @NotBlank @Size(max = 150) String title,
                            @Size(max = 2000) String description) {}
    public record StatusInput(@NotNull TaskStatus status) {}
    public record TaskView(long id, long teamId, long assigneeId, String title, String description,
                           TaskStatus status, Instant createdAt) {}
    public record Notice(long id, long projectId, NotificationType type, String message,
                         boolean read, Instant createdAt) {}
}
