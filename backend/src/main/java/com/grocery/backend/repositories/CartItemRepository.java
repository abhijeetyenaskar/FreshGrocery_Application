package com.grocery.backend.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.grocery.backend.models.CartItem;

@Repository
public interface CartItemRepository extends MongoRepository<CartItem, String> {
    Optional<CartItem> findByCartIdAndProductId(String cartId, String productId);

    List<CartItem> findByCartId(String cartId);

    void deleteByCartId(String cartId);

}
