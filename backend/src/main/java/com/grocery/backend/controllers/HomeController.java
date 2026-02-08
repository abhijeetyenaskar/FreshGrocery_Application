package com.grocery.backend.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.backend.models.NewLetterAddress;
import com.grocery.backend.services.newletterservice.NewsLetterService;
import com.grocery.backend.services.productservice.ProductService;
import com.grocery.backend.services.ratingservice.RatingService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/public")
@RequiredArgsConstructor
public class HomeController {

    private final ProductService productService;
    private final RatingService ratingService;
    private final NewsLetterService newsLetterService;

    @GetMapping("all-products")
    public ResponseEntity<?> fetchAllGroupedProducts() {
        return ResponseEntity.ok().body(this.productService.getGroupedProductsBySeller());
    }

    @GetMapping("product-ratings/{productId}")
    public ResponseEntity<?> ratingsByProductId(@PathVariable String productId) {
        return ResponseEntity.ok().body(this.ratingService.getAllRating(productId));
    }

    @PostMapping("news-letter")
    public ResponseEntity<?> saveNewsLetterEmailAddress(@RequestParam String email) {
        try {
            this.newsLetterService.getNewsLetterEmailByEmail(email)
                    .ifPresent(i -> new RuntimeException("You have already registered for Upcoming Updates!!"));
            this.newsLetterService
                    .saveAddress(NewLetterAddress.builder().email(email).build());
            return ResponseEntity.ok()
                    .body("News Letter Email Successfully Saved");
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("News Letter Internal Server Error!!");
        }
    }

}
