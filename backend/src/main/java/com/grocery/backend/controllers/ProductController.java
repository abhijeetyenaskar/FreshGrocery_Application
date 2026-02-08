package com.grocery.backend.controllers;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.grocery.backend.dtos.requests.RatingRequest;
import com.grocery.backend.methodreferences.ImageMethodReference;
import com.grocery.backend.models.Product;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.services.authservice.AuthService;
import com.grocery.backend.services.productservice.ProductService;
import com.grocery.backend.services.ratingservice.RatingService;
import com.grocery.backend.services.sseservice.SseServicePublic;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/app/protected/product")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final ImageMethodReference imageMethodReference;
    private final AuthService authService;
    private final RatingService ratingService;
    private final SseServicePublic sseServicePublic;

    @PostMapping(value = "add-product", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> addProduct(@RequestPart("product") String productJson,
            @RequestPart(name = "image", required = false) MultipartFile image) throws Exception {

        ObjectMapper productMapper = new ObjectMapper();
        Product product = productMapper.readValue(productJson, Product.class);
        if (image.isEmpty()) {
            throw new RuntimeException("Please Image is Required");
        }
        this.productService.getByName(product.getName())
                .ifPresent((i) -> new RuntimeException(i.getName() + " Already Exists!"));
        AuthenticatedContextHolder seller = this.authService.authenticatedUserInfo();
        product.setSellerId(seller.id());
        byte[] imageBytes = image.getBytes();
        this.productService.saveProductAsync(imageBytes, "freshGrocery", seller.id(),
                product,
                this.imageMethodReference::uploadImageAsync);
        return ResponseEntity.ok().body("Uploading Product, Please wait...!");

    }

    @DeleteMapping("delete-product")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> deleteProducts(@RequestParam String productId) {
        this.productService.getProductByProductId(productId).ifPresentOrElse(product -> {
            AuthenticatedContextHolder seller = this.authService.authenticatedUserInfo();
            this.productService.deleteProductAsync(productId, product.getPublicId(), seller.id(),
                    imageMethodReference::deleteImageAsync);
        }, () -> new RuntimeException("Failed To Delete Product#" + productId.substring(productId.length() - 6)));

        return ResponseEntity.ok().body("Product Deleted Successfully!");
    }

    private record ProductUpdateRequest(String productId, Double price, Double offerPrice, Integer stockCount) {
    }

    @PostMapping("update-product")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> updateProduct(@RequestBody ProductUpdateRequest request) {

        this.productService.getProductByProductId(request.productId()).ifPresentOrElse(product -> {

            if (request.stockCount() <= product.getStockCount()) {
                throw new RuntimeException("Please, Add some stock");
            }

            product.setPrice(request.price());
            product.setOfferPrice(request.offerPrice());
            product.setStockCount(request.stockCount());
            Product updateProduct = this.productService.updateProduct(product);
            this.sseServicePublic.sendEvents("PRODUCT_UPDATE", updateProduct);
        }, () -> new RuntimeException("Failed to Update Product!"));
        return ResponseEntity.ok().body("Product Updated Successfully!");
    }

    @GetMapping("seller-products")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> sellerProducts() {
        return ResponseEntity.ok().body(
                this.productService.getSellerProductsBySellerId(this.authService.authenticatedUserInfo().id()));
    }

    @PostMapping("add-rating")
    public ResponseEntity<?> addProductRating(@RequestBody RatingRequest ratingRequest) {
        try {
            this.ratingService.addRating(ratingRequest, this.authService.authenticatedUserInfo());
            return ResponseEntity.ok().body(ratingRequest.getProductId());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to post review. Please try again!!");
        }
    }

}
