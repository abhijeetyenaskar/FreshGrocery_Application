package com.grocery.backend.records;

import java.time.Instant;

import com.grocery.backend.models.Address;
import com.grocery.backend.models.EachSellerOrders;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
@ToString
public class SellerOrders {

    private String orderId;

    private String userId;
    private String userName;

    private double sellerOrderTotal;

    private EachSellerOrders sellerOrders;

    private Address address;

    private Instant orderDate;
}