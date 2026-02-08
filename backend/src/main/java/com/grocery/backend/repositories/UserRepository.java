package com.grocery.backend.repositories;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.User;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    public Optional<User> findByEmail(String email);

    public Boolean existsByEmail(String email);

    public Optional<User> findByTokenHash(String tokenHash);
}
