package com.grocery.backend.repositories;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.Order;

@Repository
public interface OrderRepository extends MongoRepository<Order, String> {
    public List<Order> findAllByUserId(String userId);
    // public List<Order> findAllBySellerId(String sellerId);
}
