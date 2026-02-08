package com.grocery.backend.services.cartservices;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.grocery.backend.models.CartItem;

@Service
public interface CartService {

        public CartItem addCartItem(String productId, String userId, Integer quantity);

        public CartItem removeCartItem(String productId, String userId, Integer quantity);

        public Map<String, List<CartItem>> getUserCarts(String id);

        public void deleteCartItemsByCartId(String userId);

        public void deleteCartItem(List<CartItem> items);

}
