package com.grocery.backend.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.grocery.backend.enums.TransactionStatus;
import com.grocery.backend.models.Transaction;

public interface TransactionRepository extends MongoRepository<Transaction, String> {

    Optional<Transaction> findByGatewayTransactionId(String gatewayTransactionId);

    Optional<Transaction> findByOrderId(String orderId);

    Optional<Transaction> findByOrderIdAndSellerId(String orderId, String sellerId);

    List<Transaction> findByUserIdOrderByCreatedAtDesc(String userId);

    List<Transaction> findBySellerIdOrderByCreatedAtDesc(String sellerId);

    boolean existsByOrderIdAndStatus(String orderId, TransactionStatus status);
}
