package com.grocery.backend.models;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SellerProductItem {
    private String productId;
    private String name;
    private String category;
    private String images;
    private double price;
    private double offerPrice;
    private int quantity;
    private double itemTotal;
    private double itemTaxAmount;
}
