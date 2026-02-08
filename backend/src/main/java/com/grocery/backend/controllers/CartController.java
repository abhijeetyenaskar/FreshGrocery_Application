package com.grocery.backend.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.grocery.backend.services.authservice.AuthService;
import com.grocery.backend.services.cartservices.CartService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/app/protected/cart")
@PreAuthorize("hasAuthority('USER')")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;
    private final AuthService authService;

    private record CartItemRequestRecord(String productId, Integer quantity) {
    }

    @PostMapping("/add-cartItem")
    public ResponseEntity<?> addCartItems(@RequestBody CartItemRequestRecord cartItemRequestRecord) {
        return ResponseEntity.ok()
                .body(this.cartService.addCartItem(cartItemRequestRecord.productId(), this.authService.authenticatedUserInfo().id(),cartItemRequestRecord.quantity()));
    }

    @PostMapping("/remove-cartItem")
    public ResponseEntity<?> removeCartItems(@RequestBody CartItemRequestRecord cartItemRequestRecord) {
        return ResponseEntity.ok().body(this.cartService.removeCartItem(cartItemRequestRecord.productId(),
                this.authService.authenticatedUserInfo().id(),cartItemRequestRecord.quantity()));
    }

    @GetMapping("/get-user-carts")
    public ResponseEntity<?> userCarts() {
        return ResponseEntity.ok().body(this.cartService
                .getUserCarts(this.authService.authenticatedUserInfo().id()));
    }

}
