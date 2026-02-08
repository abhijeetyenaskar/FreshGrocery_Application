package com.grocery.backend.repositories;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.Cart;

@Repository
public interface CartRepository extends MongoRepository<Cart, String> {

    // Optional<Cart> findByUserIdAndSellerId(String userId,String sellerId);
    Optional<Cart> findByUserId(String userId);

}
