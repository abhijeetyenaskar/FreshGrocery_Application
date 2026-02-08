package com.grocery.backend.repositories;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.Seller;

@Repository
public interface SellerRepository extends MongoRepository<Seller, String> {
    public Optional<Seller> findByEmail(String email);

    public Optional<Seller> findByTokenHash(String tokenHash);

}
