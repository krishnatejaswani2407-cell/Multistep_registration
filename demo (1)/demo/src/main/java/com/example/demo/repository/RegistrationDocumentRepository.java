package com.example.demo.repository;

import com.example.demo.document.RegistrationDocument;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RegistrationDocumentRepository
        extends MongoRepository<RegistrationDocument, String> {
}  