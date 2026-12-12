package com.projectmitra.repository;

import com.projectmitra.entity.Task;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;

public interface TaskRepository extends JpaRepository<Task, Long> {
    Optional<Task> findByIdAndTeamId(long id, long teamId);
}
