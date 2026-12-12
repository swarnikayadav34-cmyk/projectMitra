package com.projectmitra.repository;

import com.projectmitra.entity.Team;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;

public interface TeamRepository extends JpaRepository<Team, Long> {
    @Query("select t.project.id from Team t where t.id = :id")
    Optional<Long> findProjectId(long id);

    @Query("""
        select t from Team t where t.project.owner.id = :id
        or exists (select m from TeamMember m where m.team = t and m.student.id = :id)
        """)
    Page<Team> findMyTeams(long id, Pageable pageable);
}
