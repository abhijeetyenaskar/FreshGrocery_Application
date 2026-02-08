package com.grocery.backend.models;

import java.time.LocalDateTime;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Document(collection = "Grocery_Products")
public class Product {

    @Id
    private String productId;
    private String name;
    private String category;
    private double price;
    private double offerPrice;
    private String images;
    private String publicId;
    private String description;
    private String weight;
    private int stockCount;
    @Builder.Default
    private Boolean isActive = true;

    private double tax;
    private String sellerId;

    @CreatedDate
    private LocalDateTime createdAt;
    @LastModifiedDate
    private LocalDateTime updatedAt;
}
