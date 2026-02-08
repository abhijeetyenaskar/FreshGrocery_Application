package com.grocery.backend.models;

import java.time.LocalDateTime;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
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
@Document(collection = "Grocery_Ratings")
public class Rating {

    @Id
    private String ratingId;

    private String userId; 
    private String name; 
    private String email; 

    private String productId; 

    private Integer rating; 
    private String review; 

    @CreatedDate
    private LocalDateTime createdAt;
}
