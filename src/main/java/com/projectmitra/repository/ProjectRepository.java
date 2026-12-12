package com.projectmitra.repository;

import com.projectmitra.entity.Project;
import java.util.Optional;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Project p where p.id = :id")
    Optional<Project> lockById(long id);

    @Query("""
        select p from Project p
        where (:q = '' or locate(:q, lower(p.title)) > 0 or locate(:q, lower(p.description)) > 0)
        and (:domain = '' or lower(p.domain) = :domain)
        and (:technology = '' or lower(p.technology) = :technology or exists
            (select r from ProjectRequirement r where r.project = p and r.skill.name = :technology))
        """)
    Page<Project> search(String q, String domain, String technology, Pageable pageable);
}
