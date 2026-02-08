package com.grocery.backend.repositories;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.Rating;

@Repository
public interface RatingRepository extends MongoRepository<Rating,String> {

    public List<Rating> findAllByProductId(String productId);
}
