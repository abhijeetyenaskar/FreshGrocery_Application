package com.grocery.backend.records;

import com.grocery.backend.enums.SellerOrderStatus;

public record OrderUpdateData(String sellerId, String orderId, SellerOrderStatus status) {

}
