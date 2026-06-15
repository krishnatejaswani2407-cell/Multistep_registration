package com.example.demo.repository;

import com.example.demo.document.RegistrationSession;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RegistrationSessionRepository
        extends MongoRepository<RegistrationSession, String> {
}