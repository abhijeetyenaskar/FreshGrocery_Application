package com.grocery.backend.controllers;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.backend.enums.PaymentStatus;
import com.grocery.backend.models.Order;
import com.grocery.backend.services.authservice.AuthService;
import com.grocery.backend.services.orderservice.OrderService;
import com.grocery.backend.services.sseservice.SseService;
import com.grocery.backend.services.transactionservice.TransactionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/app/protected")
@RequiredArgsConstructor
public class TransactionController {

        private final TransactionService transactionService;
        private final OrderService orderService;
        private final AuthService authService;
        private final SseService sseService;

        @GetMapping("/transaction/seller-transactions")
        @PreAuthorize("hasAuthority('SELLER')")
        public ResponseEntity<?> fetchAllSellerTransaction() {

                return ResponseEntity.ok()
                                .body(this.transactionService
                                                .fetchAllSellerTransaction(
                                                                this.authService.authenticatedUserInfo().id())
                                                .reversed());
        }

        @GetMapping("/transaction/user-transactions")
        @PreAuthorize("hasAuthority('USER')")
        public ResponseEntity<?> fetchAllUserTransaction() {
                return ResponseEntity.ok()
                                .body(this.transactionService
                                                .fetchAllUserTransaction(
                                                                this.authService.authenticatedUserInfo().id())
                                                .reversed());
        }

        @PostMapping("/transaction/update-transactions")
        @PreAuthorize("hasAuthority('SELLER')")
        public ResponseEntity<?> updateCodTransaction(@RequestBody Map<String, String> request) {

                this.transactionService.refundTransaction(request.get("transactionId"))
                                .whenComplete((result, throwable) -> {
                                        if (throwable != null) {
                                        } else {
                                                Order order = this.orderService.findOrderById(result.getOrderId());
                                                order.setSellerOrders(order.getSellerOrders().stream().map(item -> {
                                                        if (item.getSellerId().equals(result.getSellerId())) {
                                                                item.setPaymentStatus(PaymentStatus.REFUNDED);
                                                        }
                                                        return item;
                                                }).toList());
                                                this.orderService.saveOrder(order);
                                                this.sseService.sendEmitterEvent(result.getUserId(),
                                                                "TRANSACTION_UPDATE",
                                                                Map.of("id", result.getId(), "status",
                                                                                result.getStatus()));

                                                this.sseService.sendEmitterEvent(result.getSellerId(),
                                                                "TRANSACTION_UPDATE",
                                                                Map.of("id", result.getId(), "status",
                                                                                result.getStatus()));

                                        }
                                });
                return ResponseEntity.ok()
                                .body("Refund Payment is in process!!");
        }
}
