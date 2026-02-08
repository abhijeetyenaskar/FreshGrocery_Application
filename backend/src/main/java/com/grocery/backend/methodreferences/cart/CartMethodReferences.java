package com.grocery.backend.methodreferences.cart;

import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.grocery.backend.models.Cart;
import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.Product;
import com.grocery.backend.repositories.CartItemRepository;
import com.grocery.backend.repositories.CartRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartMethodReferences {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;

    @SuppressWarnings("null")
    public Cart getOrCreateCart(String userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> cartRepository.save(
                        Cart.builder().userId(userId).build()));
    }

    public Boolean validate(Integer stock) {
        return stock > 0;
    }

    @SuppressWarnings("null")
    @Transactional
    public CartItem addToCart(String userId, Product product, Integer quantity) {

        Cart cart = this.getOrCreateCart(userId);
        Optional<CartItem> existingItem = this.cartItemRepository.findByCartIdAndProductId(cart.getId(),
                product.getProductId());

        if (existingItem.isPresent()) {
            CartItem cartItem = existingItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + quantity);
            return this.cartItemRepository.save(cartItem);
        } else {

            CartItem newItem = CartItem.builder()
                    .cartId(cart.getId())
                    .sellerId(product.getSellerId())
                    .productId(product.getProductId())
                    .quantity(quantity)
                    .build();
            return this.cartItemRepository.save(newItem);
        }

    }

    @SuppressWarnings("null")
    @Transactional
    public CartItem removeToCart(String userId, Product product, Integer quantity) {

        Cart cart = this.getOrCreateCart(userId);
        CartItem existingCartItem = this.cartItemRepository.findByCartIdAndProductId(cart.getId(),
                product.getProductId()).orElseThrow(() -> new RuntimeException("CartItem Not Found"));

        int updatedQuantity = existingCartItem.getQuantity() - quantity;
        if (updatedQuantity <= 0) {
            this.cartItemRepository.deleteById(existingCartItem.getId());
            return null;
        } else {
            existingCartItem.setQuantity(updatedQuantity);
            return this.cartItemRepository.save(existingCartItem);
        }
    }

}
