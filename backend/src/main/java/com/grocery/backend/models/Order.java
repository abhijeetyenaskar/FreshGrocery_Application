package com.grocery.backend.models;

import java.time.Instant;
import java.util.List;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import com.grocery.backend.enums.OverallOrderStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Builder
@Document(collection = "Grocery_Orders")
public class Order {

    @Id
    private String orderId;

    private String userId;
    private String userName;

    private double totalAmount;
    private double totalTax;
    private double grandTotal;

    private OverallOrderStatus overallStatus;

    private List<EachSellerOrders> sellerOrders;

    private Address address;

    @CreatedDate
    private Instant orderDate;
}
