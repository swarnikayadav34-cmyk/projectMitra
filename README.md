# ProjectMitra backend

A Java 21 and Spring Boot 3 REST API for student profiles, project recruitment, skill matching, team tasks, and notifications. The application uses MySQL, Hibernate, Spring Security, BCrypt, and signed JWTs.

## Local setup

Install JDK 21, Maven, and MySQL. As a MySQL administrator, create a database and a local application user.

```sql
CREATE DATABASE projectmitra_db CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;
CREATE USER 'projectmitra'@'localhost' IDENTIFIED BY 'replace-with-local-password';
GRANT ALL PRIVILEGES ON projectmitra_db.* TO 'projectmitra'@'localhost';
```

Run these commands from this project directory in PowerShell 7.

```powershell
$env:DB_USER = 'projectmitra'
$env:DB_PASSWORD = 'replace-with-local-password'
$env:JWT_SECRET = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
mvn clean install
mvn spring-boot:run
```

The JDBC URL defaults to `jdbc:mysql://localhost:3306/projectmitra_db`. Set `DB_URL` to override it. The browser origin defaults to `http://localhost:5173` and can be overridden with `CORS_ORIGIN`. Keep the same JWT secret across restarts to preserve existing tokens.

Hibernate uses `DB_DDL_AUTO=update` during local development. For deployments with a managed schema, set `DB_DDL_AUTO=validate`.

Open [Swagger UI](http://localhost:8080/swagger-ui.html) or the [OpenAPI JSON](http://localhost:8080/v3/api-docs).

## Sample requests

```powershell
$api = 'http://localhost:8080/api'
$credentials = @{ email = 'asha@example.com'; password = 'example-dev-password' }
$registration = @{ name = 'Asha' } + $credentials
Invoke-RestMethod "$api/auth/register" -Method Post -ContentType application/json -Body ($registration | ConvertTo-Json)

$login = Invoke-RestMethod "$api/auth/login" -Method Post -ContentType application/json -Body ($credentials | ConvertTo-Json)
$headers = @{ Authorization = "Bearer $($login.accessToken)" }

Invoke-RestMethod "$api/students/profile" -Method Put -Headers $headers -ContentType application/json -Body '{"bio":"Backend developer","githubUrl":"https://github.com/asha"}'
Invoke-RestMethod "$api/students/profile/skills" -Method Post -Headers $headers -ContentType application/json -Body '{"name":"Java"}'

$inputProject = @{
  title = 'Campus Map'
  description = 'Find buildings across campus'
  domain = 'Education'
  technology = 'Spring Boot'
  availablePositions = 2
  requiredSkills = @('Java', 'Spring Boot', 'MySQL')
}
$project = Invoke-RestMethod "$api/projects" -Method Post -Headers $headers -ContentType application/json -Body ($inputProject | ConvertTo-Json)
Invoke-RestMethod "$api/students/recommended?projectId=$($project.id)" -Headers $headers
```

Register and log in as a second student. Use their bearer token to call `POST /api/projects/{projectId}/apply` with `{"message":"I can help with the API"}`. The owner can look up the application in `GET /api/applications/received` and accept it with `PUT /api/applications/{applicationId}/accept`. The accepted student can find their team with `GET /api/teams/my`.

## Routes

Paths are relative to `/api`. Paginated routes accept zero-based `page`, `size`, and `sort`. Responses include `content` and `page` metadata.

- **Authentication** — `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`.
- **Students** — `GET /students?q=&skill=`, `GET /students/{studentId}`, `PUT /students/profile`, `POST /students/profile/skills`, `DELETE /students/profile/skills?name=`, `GET /students/recommended?projectId=&limit=`.
- **Projects** — `POST /projects`, `GET /projects?q=&domain=&technology=`, `GET|PUT|DELETE /projects/{projectId}`.
- **Applications** — `POST /projects/{projectId}/apply`, `GET /applications/sent`, `GET /applications/received`, `PUT /applications/{applicationId}/accept`, `PUT /applications/{applicationId}/reject`, `PUT /applications/{applicationId}/cancel`.
- **Teams** — `POST /projects/{projectId}/team`, `GET /teams/my`, `GET /teams/{teamId}`, `GET|POST /teams/{teamId}/members`, `DELETE /teams/{teamId}/members/{studentId}`.
- **Tasks** — `GET|POST /teams/{teamId}/tasks`, `PUT /teams/{teamId}/tasks/{taskId}/status`. Status values are `TODO`, `IN_PROGRESS`, and `DONE`.
- **Notifications** — `GET /notifications`, `PUT /notifications/{notificationId}/read`.

## Workflow rules

- Registration creates a student. Administrators are provisioned out of band and can use authenticated account routes. Collaboration routes require the student role.
- JWTs last one hour. Logout invalidates currently issued tokens for the account through a database-backed token version.
- The first profile PUT creates the profile. Search and recommendations include students with profiles. Skill names are normalized to lowercase.
- Project owners edit and delete projects, see recommendations, manage teams, and decide applications. Students can cancel their own pending applications. Each student can submit one application per project.
- A project has one team. The first acceptance creates it if needed. The owner leads the team without consuming a position. The input `availablePositions` sets total non-owner capacity. The response includes both `capacity` and the number of positions still available.
- Recommendations rank by the percentage of required skills matched, with student ID breaking ties. A project with zero requirements gives eligible students a 100% score. The owner and current members are excluded.
- The owner assigns tasks. The owner and assigned member can update task status. Removing a member clears their unfinished tasks and retains completed tasks.
- Deleting a project removes its requirements, team, members, tasks, and applications. Notifications retain the original project ID as history.
- Errors include `timestamp`, `status`, `message`, and `details`.

## Tests

`mvn clean install` runs a Spring MVC integration test with H2 in MySQL compatibility mode. The workflow checks persistence across transactions, authentication, ownership, matching, application decisions, capacity, tasks, and notifications.

To use MySQL, create a dedicated test schema and grant the test user access. The test uses Hibernate `create-drop` and drops its tables in that schema.

```powershell
$env:PM_TEST_DB_URL = 'jdbc:mysql://localhost:3306/projectmitra_test'
$env:PM_TEST_DB_USER = 'projectmitra_test'
$env:PM_TEST_DB_PASSWORD = 'replace-with-test-password'
mvn clean install
```
