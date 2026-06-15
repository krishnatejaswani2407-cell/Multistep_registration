package com.example.demo.controller;

import com.example.demo.document.RegistrationSession;
import com.example.demo.repository.RegistrationSessionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/session")
@CrossOrigin("*")
public class RegistrationSessionController {

    @Autowired
    private RegistrationSessionRepository repository;

    @PostMapping
    public RegistrationSession saveSession(
            @RequestBody RegistrationSession session) {

        return repository.save(session);
    }

    @GetMapping("/{id}")
    public RegistrationSession getSession(
            @PathVariable String id) {

        return repository.findById(id)
                .orElse(null);
    }

    @GetMapping
    public List<RegistrationSession> getAllSessions() {
        return repository.findAll();
    }
}