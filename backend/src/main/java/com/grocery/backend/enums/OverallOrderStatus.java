package com.grocery.backend.enums;

public enum OverallOrderStatus {
    PENDING, // User placed the order but sellers haven’t accepted yet
    CONFIRMED, // All sellers have confirmed
    PARTIALLY_CONFIRMED, // Some sellers confirmed, others pending
    PROCESSING, // Sellers are preparing items
    SHIPPED, // All items shipped
    PARTIALLY_SHIPPED, // Some sellers shipped
    DELIVERED, // All items delivered successfully
    PARTIALLY_DELIVERED, // Some delivered, others pending
    CANCELLED, // Entire order cancelled (by user or all sellers)
    PARTIALLY_CANCELLED, // Some seller(s) cancelled their part
    RETURNED, // User returned all items
    PARTIALLY_RETURNED, // Some items returned
    FAILED; // Payment or system failure
}
