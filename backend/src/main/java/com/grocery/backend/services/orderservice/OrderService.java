
package com.grocery.backend.services.orderservice;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.CompletableFuture;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.Order;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.DeliveryAddressInput;
import com.grocery.backend.records.OrderUpdateData;
import com.grocery.backend.records.SalesReportByDates;
import com.grocery.backend.records.SellerOrders;

@Service
public interface OrderService {
    public void placeOrder(AuthenticatedContextHolder user, Map<String, List<CartItem>> mapCartItems,
            DeliveryAddressInput delivery);

    public List<Order> ordersByUserId(String userId);

    public List<SellerOrders> ordersBySellerId(String sellerId);

    public Set<SalesReportByDates> sellerSalesReport(String sellerId, Instant start, Instant end);

    public CompletableFuture<Order> orderPaymentBySeller(String orderId, String sellerId, String paymentType);

    public CompletableFuture<Order> updateSellerStatus(OrderUpdateData orderUpdate);

    public Order findOrderById(String orderId);

    public void saveOrder(Order order);
}
