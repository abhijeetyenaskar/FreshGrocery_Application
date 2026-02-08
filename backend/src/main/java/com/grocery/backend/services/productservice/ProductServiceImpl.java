package com.grocery.backend.services.productservice;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.grocery.backend.customfunctionals.image.DeleteImage;
import com.grocery.backend.customfunctionals.image.UploadImage;
import com.grocery.backend.models.Product;
import com.grocery.backend.records.SellerProductResponse;
import com.grocery.backend.repositories.ProductRepository;
import com.grocery.backend.repositories.SellerRepository;
import com.grocery.backend.services.sseservice.SseService;
import com.grocery.backend.services.sseservice.SseServicePublic;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final SseService sseService;
    private final SseServicePublic sseServicePublic;
    private final ProductRepository productRepository;
    private final SellerRepository sellerRepository;

    @Override
    public List<Product> getProducts() {
        return this.productRepository.findAll();
    }

    @SuppressWarnings("null")
    @Override
    @Transactional
    public void deleteProductAsync(String productId, String public_id, String sessionId, DeleteImage deleteImage) {
        if (public_id != null && !public_id.isEmpty()) {
            deleteImage.deleteImage(public_id, sessionId).whenComplete((result, throwable) -> {
                this.productRepository.deleteById(productId);
                sseService.sendEmitterEvent(sessionId, "PRODUCT_REMOVED", productId);
                sseServicePublic.sendEvents("PRODUCT_REMOVED", productId);
            });
        } else {
            this.productRepository.deleteById(productId);
            sseService.sendEmitterEvent(sessionId, "PRODUCT_DELETED", productId);
            sseServicePublic.sendEvents("PRODUCT_REMOVED", productId);
        }
    }

    @Override
    public void saveProductAsync(byte[] fileByte, String folder, String sessionId, Product product,
            UploadImage image) throws Exception {

        image.uploadImage(fileByte, folder, sessionId)
                .whenComplete((result, throwable) -> {
                    if (throwable != null) {
                        this.sseService.sendEmitterEvent(sessionId, "ERROR", throwable.getMessage());
                    } else {
                        product.setPublicId(result.publicId());
                        product.setImages(result.secureUrl());
                        Product saveProduct = this.productRepository.save(product);
                        this.sseService.sendEmitterEvent(sessionId, "PRODUCT_ADDED", saveProduct);
                        this.sseServicePublic.sendEvents("PRODUCT_ADDED", saveProduct);
                    }
                });
    }

    @Override
    public List<Product> getSellerProductsBySellerId(String sellerId) {
        return this.productRepository.findAllBySellerId(sellerId);
    }

    @Override
    public Optional<Product> getByName(String name) {
        return this.productRepository.findByName(name);
    }

    @SuppressWarnings("null")
    @Override
    public Product updateProduct(Product product) {
        return this.productRepository.save(product);
    }

    @Override
    public List<SellerProductResponse> getGroupedProductsBySeller() {
        return this.sellerRepository.findAll().stream().map(seller -> {
            List<Product> sellerProducts = this.productRepository.findBySellerIdAndIsActiveIsTrue(seller.getSellerId());
            return new SellerProductResponse(seller.getName(), seller.getSellerId(), sellerProducts);
        }).toList();
    }

    @SuppressWarnings("null")
    @Override
    public Optional<Product> getProductByProductId(String productId) {
        return this.productRepository.findById(productId);
    }

}
