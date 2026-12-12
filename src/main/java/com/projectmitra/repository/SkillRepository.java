package com.projectmitra.repository;

import com.projectmitra.entity.Skill;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;

public interface SkillRepository extends JpaRepository<Skill, Long> {
    Optional<Skill> findByName(String name);

    @Modifying
    @Query(value = "insert into skills (name) values (:name) on duplicate key update name = :name", nativeQuery = true)
    void ensureExists(String name);
}
