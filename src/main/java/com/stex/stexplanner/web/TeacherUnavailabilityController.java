package com.stex.stexplanner.web;

import com.stex.stexplanner.domain.TeacherUnavailability;
import com.stex.stexplanner.repository.TeacherUnavailabilityRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/unavailabilities")
public class TeacherUnavailabilityController {

    private final TeacherUnavailabilityRepository repository;

    public TeacherUnavailabilityController(TeacherUnavailabilityRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<TeacherUnavailability> all() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public TeacherUnavailability byId(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TeacherUnavailability create(@RequestBody TeacherUnavailability u) {
        u.setId(null);
        return repository.save(u);
    }

    @PutMapping("/{id}")
    public TeacherUnavailability update(@PathVariable Long id, @RequestBody TeacherUnavailability u) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        u.setId(id);
        return repository.save(u);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repository.deleteById(id);
    }
}
