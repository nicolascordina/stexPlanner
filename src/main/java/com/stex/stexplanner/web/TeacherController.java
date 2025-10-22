package com.stex.stexplanner.web;

import com.stex.stexplanner.domain.Teacher;
import com.stex.stexplanner.domain.TeacherUnavailability;
import com.stex.stexplanner.repository.LessonRepository;
import com.stex.stexplanner.repository.TeacherRepository;
import com.stex.stexplanner.repository.TeacherUnavailabilityRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/teachers")
public class TeacherController {

    private final TeacherRepository repository;
    private final TeacherUnavailabilityRepository unavailabilityRepository;
    private final LessonRepository lessonRepository;

    public TeacherController(TeacherRepository repository,
                             TeacherUnavailabilityRepository unavailabilityRepository,
                             LessonRepository lessonRepository) {
        this.repository = repository;
        this.unavailabilityRepository = unavailabilityRepository;
        this.lessonRepository = lessonRepository;
    }

    @GetMapping
    public List<Teacher> all() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Teacher byId(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Teacher create(@RequestBody Teacher t) {
        t.setId(null);
        return repository.save(t);
    }

    @PutMapping("/{id}")
    public Teacher update(@PathVariable Long id, @RequestBody Teacher t) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        t.setId(id);
        return repository.save(t);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repository.deleteById(id);
    }

    // Indisponibilités d'un professeur
    @GetMapping("/{id}/unavailabilities")
    public List<TeacherUnavailability> unavailabilities(@PathVariable Long id) {
        ensureTeacherExists(id);
        return unavailabilityRepository.findByTeacher_Id(id);
    }

    @PostMapping("/{id}/unavailabilities")
    @ResponseStatus(HttpStatus.CREATED)
    public TeacherUnavailability addUnavailability(@PathVariable Long id, @RequestBody TeacherUnavailability body) {
        Teacher teacher = repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        body.setId(null);
        body.setTeacher(teacher);
        return unavailabilityRepository.save(body);
    }

    @DeleteMapping("/{id}/unavailabilities/{unavailabilityId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeUnavailability(@PathVariable Long id, @PathVariable Long unavailabilityId) {
        ensureTeacherExists(id);
        TeacherUnavailability u = unavailabilityRepository.findById(unavailabilityId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if (!u.getTeacher().getId().equals(id)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mismatch teacher/unavailability");
        }
        unavailabilityRepository.deleteById(unavailabilityId);
    }

    // Vérifier la disponibilité d'un professeur sur une plage horaire
    @GetMapping("/{id}/availability")
    public AvailabilityResponse checkAvailability(@PathVariable Long id,
                                                  @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
                                                  @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        ensureTeacherExists(id);
        if (!start.isBefore(end)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "start must be before end");
        }
        boolean hasUnavailability = !unavailabilityRepository.findOverlaps(id, start, end).isEmpty();
        boolean hasLessons = !lessonRepository.findOverlappingLessonsForTeacher(id, start, end).isEmpty();
        boolean available = !(hasUnavailability || hasLessons);
        String message = available ? "Disponible" :
                "Conflit: " + (hasUnavailability ? "indisponibilité " : "") + (hasLessons ? "leçon " : "");
        return new AvailabilityResponse(available, message);
    }

    private void ensureTeacherExists(Long id) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }

    public static class AvailabilityResponse {
        private boolean available;
        private String message;

        public AvailabilityResponse(boolean available, String message) {
            this.available = available;
            this.message = message;
        }

        public boolean isAvailable() {
            return available;
        }

        public String getMessage() {
            return message;
        }
    }
}
