package com.example.demo.controller;

import com.example.demo.document.RegistrationDocument;
import com.example.demo.repository.RegistrationDocumentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/mongo-registration")
@CrossOrigin("*")
public class RegistrationMongoController {

    @Autowired
    private RegistrationDocumentRepository repository;

    @PostMapping
    public RegistrationDocument save(
            @RequestBody RegistrationDocument registration) {

        return repository.save(registration);
    }
}