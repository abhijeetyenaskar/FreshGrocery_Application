
package com.grocery.backend.models;

import java.util.List;

import com.grocery.backend.enums.PaymentMethod;
import com.grocery.backend.enums.PaymentStatus;
import com.grocery.backend.enums.SellerOrderStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EachSellerOrders {

    private String sellerId;
    private String sellerName;
    private List<SellerProductItem> items;

    private double subTotal;
    private double taxAmount;
    private double sellerTotal; // subTotal + taxAmount

    private SellerOrderStatus status; // PENDING, PACKED, SHIPPED, DELIVERED

    private PaymentMethod paymentMethod;
    private PaymentStatus paymentStatus;

}
