package com.grocery.backend.repositories;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.QuestionsAsked;

@Repository
public interface QuestionAskedRepository extends MongoRepository<QuestionsAsked, String> {
    public Optional<QuestionsAsked> findByEmail(String email);
}
