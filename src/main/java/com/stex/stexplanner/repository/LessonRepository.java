package com.stex.stexplanner.repository;

import com.stex.stexplanner.domain.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {

    @Query("select l from Lesson l join l.professors p " +
           "where p.id = :teacherId and l.startDate < :end and l.endDate > :start")
    List<Lesson> findOverlappingLessonsForTeacher(@Param("teacherId") Long teacherId,
                                                  @Param("start") LocalDateTime start,
                                                  @Param("end") LocalDateTime end);
}
