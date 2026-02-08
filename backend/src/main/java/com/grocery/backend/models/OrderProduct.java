package com.grocery.backend.models;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@ToString
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderProduct {

    private String productId;
    private String name;
    private String category;
    private Double price;
    private Double offerPrice;
    private String images;
    private List<String> description;
    private Integer quantity;
}
