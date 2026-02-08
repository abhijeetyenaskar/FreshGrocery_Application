package com.grocery.backend.controllers;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.util.ObjectUtils;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.DeliveryAddressInput;
import com.grocery.backend.records.OrderUpdateData;
import com.grocery.backend.records.SalesReportByDates;
import com.grocery.backend.services.authservice.AuthService;
import com.grocery.backend.services.cartservices.CartService;
import com.grocery.backend.services.orderservice.OrderService;
import com.grocery.backend.services.sseservice.SseService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/app/protected")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final CartService cartService;
    private final AuthService authService;
    private final SseService sseService;

    @PostMapping("order/checkout")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<?> placeOrder(@Valid @RequestBody DeliveryAddressInput delivery,
            BindingResult bindingResult) {
        try {
            if (bindingResult.hasErrors()) {
                Map<String, String> errors = new HashMap<>();
                bindingResult.getFieldErrors().forEach(error -> {
                    errors.put(error.getField(), error.getDefaultMessage());
                });
                return ResponseEntity.badRequest()
                        .body(errors.values().stream().sorted().toList());
            }
            AuthenticatedContextHolder baseUser = this.authService.authenticatedUserInfo();
            this.orderService.placeOrder(baseUser,
                    this.cartService.getUserCarts(baseUser.id()),
                    new DeliveryAddressInput(delivery.street(), delivery.city(),
                            delivery.state(), delivery.postal(), delivery.phone(), delivery.paymentMethod()));

            return ResponseEntity.ok().body("Please Wait!! Order Placing is in Process.");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.ok().body("Order Placing Failed!!");
        }
    }

    @GetMapping("order/all-user-orders")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<?> getAllUserCart() {
        try {
            AuthenticatedContextHolder authenticatedUserInfo = this.authService.authenticatedUserInfo();
            return ResponseEntity.ok()
                    .body(this.orderService.ordersByUserId(authenticatedUserInfo.id()).reversed());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Fetching Order Found Internal Error.");
        }
    }

    @PostMapping("/order/update-seller-orders-status")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<?> updateSellerOrderStatus(@RequestBody OrderUpdateData data) {
        try {
            this.orderService.updateSellerStatus(data).whenComplete((result, throwable) -> {
                if (throwable != null) {
                } else {
                    this.sseService.sendEmitterEvent(data.sellerId(), "ORDER_UPDATE",
                            data);
                    this.sseService.sendEmitterEvent(result.getUserId(), "ORDER_UPDATE",
                            Map.of("sellerId", data.sellerId(), "orderId", data.orderId(), "status", data.status(),
                                    "overallStatus", result.getOverallStatus()));
                }
            });
            return ResponseEntity.ok().body("Order Status Changed!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Order Status change failed.");
        }
    }

    @PostMapping("/order/update-user-orders-status")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> updateUserOrderStatus(@RequestBody OrderUpdateData data) {
        try {
            this.orderService.updateSellerStatus(data).whenComplete((result, throwable) -> {
                if (throwable != null) {
                } else {
                    this.sseService.sendEmitterEvent(data.sellerId(), "ORDER_UPDATE",
                            data);
                    this.sseService.sendEmitterEvent(result.getUserId(), "ORDER_UPDATE",
                            Map.of("sellerId", data.sellerId(), "orderId", data.orderId(), "status", data.status(),
                                    "overallStatus", result.getOverallStatus()));
                }
            });
            return ResponseEntity.ok().body("Order Status Change in Process!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Order Status change failed.");
        }

    }

    private record PaymentRequestRecord(String orderId, String type) {
    }

    @PostMapping("/order/payment")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> paymentOrders(@RequestBody PaymentRequestRecord record) {
        try {

            String sellerId = this.authService.authenticatedUserInfo().id();
            this.orderService
                    .orderPaymentBySeller(record.orderId(), sellerId,
                            record.type())
                    .whenComplete((result, throwable) -> {
                        this.sseService.sendEmitterEvent(result.getUserId(), "ORDER_UPDATE",
                                Map.of("sellerId", sellerId, "orderId", result.getOrderId(), "status", "DELIVERED",
                                        "overallStatus", result.getOverallStatus()));
                        this.sseService.sendEmitterEvent(sellerId, "ORDER_UPDATE",
                                Map.of("sellerId", sellerId, "orderId", result.getOrderId(), "status", "DELIVERED"));
                    });
            return ResponseEntity.ok().body("Order Payment is in progress..! ");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Order Status change failed.");
        }

    }

    @GetMapping("/order/allorders")
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> allOrders() {
        AuthenticatedContextHolder authenticatedUserInfo = this.authService.authenticatedUserInfo();
        return ResponseEntity.ok()
                .body(this.orderService.ordersBySellerId(authenticatedUserInfo.id()).reversed());
    }

    @PostMapping(value = "/order/seller-report", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAuthority('SELLER')")
    public ResponseEntity<?> getSellerReport(@RequestParam(required = false) Instant start,
            @RequestParam(required = false) Instant end) {

        if (ObjectUtils.isEmpty(start)) {
            start = Instant.now();
        }
        if (ObjectUtils.isEmpty(end)) {
            end = Instant.now();
        }
        Set<SalesReportByDates> sellerSalesReport = this.orderService
                .sellerSalesReport(this.authService.authenticatedUserInfo().id(), start, end);

        return ResponseEntity.ok()
                .body(sellerSalesReport);
    }

}
