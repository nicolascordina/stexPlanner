package com.stex.stexplanner.repository;

import com.stex.stexplanner.domain.TeacherUnavailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface TeacherUnavailabilityRepository extends JpaRepository<TeacherUnavailability, Long> {

    List<TeacherUnavailability> findByTeacher_Id(Long teacherId);

    @Query("select u from TeacherUnavailability u " +
           "where u.teacher.id = :teacherId and u.startDateTime < :end and u.endDateTime > :start")
    List<TeacherUnavailability> findOverlaps(@Param("teacherId") Long teacherId,
                                             @Param("start") LocalDateTime start,
                                             @Param("end") LocalDateTime end);
}
