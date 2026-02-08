package com.grocery.backend.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.Product;

@Repository
public interface ProductRepository extends MongoRepository<Product, String> {

    Optional<Product> findByName(String name);

    List<Product> findAllBySellerId(String sellerId);

    List<Product> findBySellerIdAndIsActiveIsTrue(String sellerId);

    Boolean existsByName(String name);

    

}
