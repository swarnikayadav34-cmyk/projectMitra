package com.projectmitra.repository;

import com.projectmitra.entity.Application;
import java.util.Optional;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Optional<Application> findByProjectIdAndStudentId(long projectId, long studentId);
    Page<Application> findByStudentId(long studentId, Pageable pageable);
    Page<Application> findByProjectOwnerId(long ownerId, Pageable pageable);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select a from Application a where a.id = :id")
    Optional<Application> lockById(long id);

    @Query("select a.project.id from Application a where a.id = :id")
    Optional<Long> findProjectId(long id);
}
