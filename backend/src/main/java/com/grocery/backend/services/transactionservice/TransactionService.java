package com.grocery.backend.services.transactionservice;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.Order;
import com.grocery.backend.models.Transaction;

@Service
public interface TransactionService {

    public void createCodTransaction(Order order);

    public Optional<Transaction> getTransactionByOrderIdAndSellerId(String orderId, String sellerId);

    public CompletableFuture<Transaction> refundTransaction(String transactionId);

    public Transaction saveTransaction(Transaction transaction);

    public List<Transaction> fetchAllUserTransaction(String userId);

    public List<Transaction> fetchAllSellerTransaction(String sellerId);
}
