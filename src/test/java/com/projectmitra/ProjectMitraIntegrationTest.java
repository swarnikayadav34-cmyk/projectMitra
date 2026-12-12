package com.projectmitra;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.projectmitra.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.request;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.http.HttpMethod.*;

@SpringBootTest
@AutoConfigureMockMvc
class ProjectMitraIntegrationTest {
    private static final String PASSWORD = "integration-password";
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;
    @Autowired UserRepository users;

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", () -> setting("PM_TEST_DB_URL",
            "jdbc:h2:mem:projectmitra;MODE=MySQL;DB_CLOSE_DELAY=-1"));
        registry.add("spring.datasource.username", () -> setting("PM_TEST_DB_USER", "sa"));
        registry.add("spring.datasource.password", () -> setting("PM_TEST_DB_PASSWORD", ""));
        registry.add("spring.jpa.hibernate.ddl-auto", () -> "create-drop");
        registry.add("app.jwt.secret", () -> java.util.Base64.getEncoder().encodeToString(
            new java.security.SecureRandom().generateSeed(32)));
    }

    @Test
    void collaborationWorkflowPersistsAndEnforcesPermissions() throws Exception {
        call(GET, "/api/auth/me", null, null).andExpect(status().isUnauthorized());
        var owner = register("owner");
        var first = register("first");
        var second = register("second");
        var third = register("third");
        String ownerToken = login("owner");
        String firstToken = login("first");
        String secondToken = login("second");
        String thirdToken = login("third");
        long firstId = first.path("id").asLong();
        long secondId = second.path("id").asLong();

        assertThat(users.findById(firstId).orElseThrow().getPasswordHash()).startsWith("$2")
            .isNotEqualTo(PASSWORD);
        call(GET, "/api/auth/me", ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(owner.path("id").asInt()));
        call(GET, "/api/auth/me", ownerToken + "bad", null).andExpect(status().isUnauthorized())
            .andExpect(jsonPath("$.status").value(401));

        call(PUT, "/api/students/profile", firstToken, """
            {"bio":"Backend developer","githubUrl":"https://github.com/example"}
            """).andExpect(status().isOk());
        call(POST, "/api/students/profile/skills", firstToken, """
            {"name":"Java"}
            """).andExpect(status().isOk());
        call(GET, "/api/students?skill=java", ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.content[0].id").value(firstId));

        String project = """
            {"title":"Campus Map","description":"A searchable campus map","domain":"Education",
             "technology":"Spring Boot","availablePositions":1,"requiredSkills":["Java","MySQL"]}
            """;
        call(POST, "/api/projects", ownerToken, "{}").andExpect(status().isBadRequest());
        long projectId = read(call(POST, "/api/projects", ownerToken, project)
            .andExpect(status().isCreated())).path("id").asLong();
        String projectPath = "/api/projects/" + projectId;
        call(PUT, projectPath, firstToken, project).andExpect(status().isForbidden());
        call(PUT, projectPath, ownerToken, project.replace("MySQL", "SQL")).andExpect(status().isOk())
            .andExpect(jsonPath("$.requiredSkills[1]").value("sql"));
        call(GET, "/api/projects?q=campus&domain=education&technology=sql", firstToken, null)
            .andExpect(status().isOk()).andExpect(jsonPath("$.content[0].id").value(projectId));
        call(GET, "/api/students/recommended?projectId=" + projectId, ownerToken, null)
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].matchPercentage").value(50.0));

        long teamId = read(call(POST, projectPath + "/team", ownerToken, """
            {"name":"Campus Team"}
            """).andExpect(status().isCreated())).path("id").asLong();
        String teamPath = "/api/teams/" + teamId;
        call(GET, teamPath, thirdToken, null).andExpect(status().isForbidden());
        call(POST, projectPath + "/apply", ownerToken, "{}").andExpect(status().isConflict());
        long firstApplication = apply(projectPath, firstToken);
        long secondApplication = apply(projectPath, secondToken);
        long thirdApplication = apply(projectPath, thirdToken);
        call(POST, projectPath + "/apply", firstToken, "{}").andExpect(status().isConflict());
        call(GET, "/api/applications/sent", firstToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.content[0].status").value("PENDING"));
        call(GET, "/api/applications/received", ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.page.totalElements").value(3));
        call(PUT, application(firstApplication, "accept"), firstToken, null).andExpect(status().isForbidden());
        call(PUT, application(firstApplication, "accept"), ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ACCEPTED"));
        call(PUT, application(secondApplication, "accept"), ownerToken, null).andExpect(status().isConflict());
        call(PUT, application(secondApplication, "reject"), ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("REJECTED"));
        call(PUT, application(thirdApplication, "cancel"), thirdToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("CANCELLED"));
        call(GET, "/api/teams/my", firstToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.content[0].id").value(teamId));
        call(GET, teamPath + "/members", firstToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$[0].studentId").value(firstId));
        call(GET, projectPath, firstToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.availablePositions").value(0));

        long taskId = read(call(POST, teamPath + "/tasks", ownerToken,
            "{\"title\":\"Design the API\",\"assigneeId\":" + firstId + "}")
            .andExpect(status().isCreated())).path("id").asLong();
        call(PUT, teamPath + "/tasks/" + taskId + "/status", firstToken, """
            {"status":"DONE"}
            """).andExpect(status().isOk());
        call(GET, teamPath + "/tasks", ownerToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$[0].status").value("DONE"));
        var notices = read(call(GET, "/api/notifications", firstToken, null).andExpect(status().isOk()));
        assertThat(notices.path("content").size()).isEqualTo(3);
        long noticeId = notices.path("content").get(0).path("id").asLong();
        call(PUT, "/api/notifications/" + noticeId + "/read", ownerToken, null).andExpect(status().isNotFound());
        call(PUT, "/api/notifications/" + noticeId + "/read", firstToken, null).andExpect(status().isOk())
            .andExpect(jsonPath("$.read").value(true));

        call(DELETE, teamPath + "/members/" + firstId, ownerToken, null).andExpect(status().isNoContent());
        call(POST, teamPath + "/members", ownerToken, "{\"studentId\":" + secondId + "}")
            .andExpect(status().isOk());
        call(DELETE, "/api/students/profile/skills?name=java", firstToken, null).andExpect(status().isNoContent());
        call(DELETE, projectPath, ownerToken, null).andExpect(status().isNoContent());
        call(GET, projectPath, ownerToken, null).andExpect(status().isNotFound());
        call(POST, "/api/auth/logout", ownerToken, null).andExpect(status().isNoContent());
        call(GET, "/api/auth/me", ownerToken, null).andExpect(status().isUnauthorized());
        call(GET, "/api/auth/me", login("owner"), null).andExpect(status().isOk());
    }

    private static String setting(String name, String fallback) {
        return System.getenv().getOrDefault(name, fallback);
    }

    private JsonNode register(String name) throws Exception {
        return read(call(POST, "/api/auth/register", null, """
            {"name":"%s","email":"%s@example.com","password":"%s"}
            """.formatted(name, name, PASSWORD)).andExpect(status().isCreated()));
    }

    private String login(String name) throws Exception {
        return read(call(POST, "/api/auth/login", null, """
            {"email":"%s@example.com","password":"%s"}
            """.formatted(name, PASSWORD)).andExpect(status().isOk())).path("accessToken").asText();
    }

    private long apply(String path, String token) throws Exception {
        return read(call(POST, path + "/apply", token, "{}").andExpect(status().isCreated())).path("id").asLong();
    }

    private String application(long id, String action) {
        return "/api/applications/" + id + "/" + action;
    }

    private ResultActions call(org.springframework.http.HttpMethod method, String path, String token, String body)
        throws Exception {
        var request = request(method, path);
        if (token != null) request.header("Authorization", "Bearer " + token);
        if (body != null) request.contentType(MediaType.APPLICATION_JSON).content(body);
        return mvc.perform(request);
    }

    private JsonNode read(ResultActions result) throws Exception {
        return json.readTree(result.andReturn().getResponse().getContentAsByteArray());
    }
}
