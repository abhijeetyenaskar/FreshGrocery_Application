package com.grocery.backend.services.transactionservice;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

import org.springframework.stereotype.Service;

import com.grocery.backend.enums.TransactionStatus;
import com.grocery.backend.models.Order;
import com.grocery.backend.models.Transaction;
import com.grocery.backend.repositories.TransactionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TransactionServiceImpl implements TransactionService {

    private final TransactionRepository transactionRepository;

    @SuppressWarnings("null")
    @Override
    public void createCodTransaction(Order order) {

        order.getSellerOrders().stream().forEach(o -> {
            saveTransaction(Transaction.builder().subTotal(o.getSubTotal()).tax(o.getTaxAmount())
                    .totalAmount(o.getSellerTotal()).userId(order.getUserId()).orderId(order.getOrderId())
                    .paymentMethod(o.getPaymentMethod()).sellerId(o.getSellerId()).paymentType("No Defined")
                    .status(TransactionStatus.PENDING).build());
        });
    }

    @Override
    public Optional<Transaction> getTransactionByOrderIdAndSellerId(String orderId, String sellerId) {
        return this.transactionRepository.findByOrderIdAndSellerId(orderId, sellerId);
    }

    @SuppressWarnings("null")
    @Override
    public Transaction saveTransaction(Transaction transaction) {
        return this.transactionRepository.save(transaction);
    }

    @Override
    public List<Transaction> fetchAllUserTransaction(String userId) {
        return this.transactionRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public List<Transaction> fetchAllSellerTransaction(String sellerId) {
        return this.transactionRepository.findBySellerIdOrderByCreatedAtDesc(sellerId);
    }

    @Override
    public CompletableFuture<Transaction> refundTransaction(String transactionId) {

        return CompletableFuture.supplyAsync(() -> {
            @SuppressWarnings("null")
            Transaction transaction = this.transactionRepository.findById(transactionId)
                    .orElseThrow(() -> new RuntimeException("Order Transaction Not Found"));
            transaction.setStatus(TransactionStatus.REFUNDED);
            transaction.setUpdatedAt(Instant.now());
            return this.transactionRepository.save(transaction);
        });
    }

}
