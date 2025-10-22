package com.stex.stexplanner.web;

import com.stex.stexplanner.domain.Sport;
import com.stex.stexplanner.repository.SportRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/sports")
public class SportController {

    private final SportRepository repository;

    public SportController(SportRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Sport> all() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Sport byId(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Sport create(@RequestBody Sport s) {
        s.setId(null);
        return repository.save(s);
    }

    @PutMapping("/{id}")
    public Sport update(@PathVariable Long id, @RequestBody Sport s) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        s.setId(id);
        return repository.save(s);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repository.deleteById(id);
    }
}
