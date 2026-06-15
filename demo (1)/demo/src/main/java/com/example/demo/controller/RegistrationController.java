package com.example.demo.controller;

import com.example.demo.entity.Registration;
import com.example.demo.repository.RegistrationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/registration")
@CrossOrigin("*")
public class RegistrationController {

    @Autowired
    private RegistrationRepository repository;

    @PostMapping
    public Registration saveRegistration(
            @RequestBody Registration registration) {

        return repository.save(registration);
    }
}