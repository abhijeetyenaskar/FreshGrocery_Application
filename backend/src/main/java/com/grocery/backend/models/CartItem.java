package com.grocery.backend.models;

import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "Grocery_CartItems")
public class CartItem {

    private String id;
    private String cartId;
    private String sellerId;
    private String productId;
    private int quantity;

}