package com.grocery.backend.repositories;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.NewLetterAddress;

@Repository
public interface NewLetterRepository extends MongoRepository<NewLetterAddress, String> {
    Optional<NewLetterAddress> findByEmail(String email);
}
