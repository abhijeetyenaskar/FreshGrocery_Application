package com.grocery.backend.models;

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
public class QuestionsAsked {
    private String questionId;
    private String name;
    private String email;
    private String phone;
    private String subject;
    private String message;

}
