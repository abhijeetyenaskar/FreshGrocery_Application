package com.grocery.backend.customfunctionals.order;

import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.Order;
import com.grocery.backend.models.Product;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.DeliveryAddressInput;

@FunctionalInterface
public interface PlaceOrder {

    CompletableFuture<Order> checkoutOrder(List<Product> products, AuthenticatedContextHolder user,
            Map<String, List<CartItem>> mapCartItems,
            DeliveryAddressInput delivery);
}
