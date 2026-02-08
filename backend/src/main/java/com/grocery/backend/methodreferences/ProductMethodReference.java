package com.grocery.backend.methodreferences;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.Product;
import com.grocery.backend.repositories.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductMethodReference {

    private final ProductRepository productRepository;

    @SuppressWarnings("null")
    public Product fetchProduct(String productId) {
        return this.productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product Not Found"));
    }
}
