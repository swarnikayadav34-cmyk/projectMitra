package com.projectmitra.repository;

import com.projectmitra.entity.StudentProfile;
import com.projectmitra.enums.Role;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByStudentId(long studentId);

    @Query("""
        select p from StudentProfile p where p.student.role = com.projectmitra.enums.Role.STUDENT
        and (:q = '' or locate(:q, lower(p.student.name)) > 0)
        and (:skill = '' or exists (select s from StudentSkill s where s.profile = p and s.skill.name = :skill))
        """)
    Page<StudentProfile> search(String q, String skill, Pageable pageable);

    @EntityGraph(attributePaths = {"student", "skills", "skills.skill"})
    List<StudentProfile> findDistinctByStudentRoleAndStudentIdNot(Role role, long ownerId);
}
