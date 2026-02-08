package com.grocery.backend.models;

import java.time.Instant;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import com.grocery.backend.enums.PaymentMethod;
import com.grocery.backend.enums.TransactionStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Document(collection = "Grocery_Transactions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Transaction {

    @Id
    private String id;

    @Indexed(sparse = true)
    private String gatewayTransactionId;

    @Indexed
    private String orderId;
    private String sellerId;
    private String userId;

    private Double tax;
    private Double subTotal;
    private Double totalAmount;

    private PaymentMethod paymentMethod;
    private String paymentType;
    @Indexed
    private TransactionStatus status;

    private String failureReason;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
