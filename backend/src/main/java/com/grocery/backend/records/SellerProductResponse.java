package com.grocery.backend.records;

import java.util.List;

import com.grocery.backend.models.Product;

public record SellerProductResponse(String sellerName,String sellerId, List<Product> products) {
    
}
