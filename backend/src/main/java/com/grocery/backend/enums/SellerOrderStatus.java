package com.grocery.backend.enums;

public enum SellerOrderStatus {
    PENDING, // Order placed by user but not yet accepted by seller
    CONFIRMED, // Seller accepted and will fulfill
    REJECTED, // Seller rejected (e.g., out of stock)
    PROCESSING, // Seller preparing the products
    READY_TO_SHIP, // Seller packed and ready
    SHIPPED, // Shipped by the seller
    DELIVERED, // Delivered successfully
    CANCELLED, // Cancelled by seller
    RETURN_REQUESTED, // User requested a return for this seller's items
    RETURNED; // Return completed
}
