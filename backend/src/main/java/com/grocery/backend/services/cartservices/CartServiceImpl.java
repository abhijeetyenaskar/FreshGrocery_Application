package com.grocery.backend.services.cartservices;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.grocery.backend.customfunctionals.TriFunction;
import com.grocery.backend.methodreferences.cart.CartMethodReferences;
import com.grocery.backend.models.Cart;
import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.Product;
import com.grocery.backend.repositories.CartItemRepository;
import com.grocery.backend.repositories.CartRepository;
import com.grocery.backend.services.productservice.ProductService;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final CartMethodReferences cartMethodReferences;
    private final ProductService productService;
    private final Function<Integer, Boolean> stockValidator;
    private final TriFunction<String, Product, Integer, CartItem> addToCartItemMethod;
    private final TriFunction<String, Product, Integer, CartItem> removeToCartItemMethod;

    public CartServiceImpl(CartRepository cartRepository, CartItemRepository cartItemRepository,
            CartMethodReferences cartMethodReferences, ProductService productService) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.cartMethodReferences = cartMethodReferences;
        this.productService = productService;
        this.stockValidator = this.cartMethodReferences::validate;
        this.addToCartItemMethod = this.cartMethodReferences::addToCart;
        this.removeToCartItemMethod = this.cartMethodReferences::removeToCart;
    }

    @Override
    public CartItem addCartItem(String productId, String userId, Integer quantity) {
        Product product = this.productService.getProductByProductId(productId).orElseThrow(() -> {
            throw new RuntimeException("No Product to Add in Cart.");
        });
        if (!stockValidator.apply(product.getStockCount())) {
            throw new RuntimeException("Not enough stock available");
        }
        return addToCartItemMethod.apply(userId, product, quantity);
    }

    @Override
    public CartItem removeCartItem(String productId, String userId, Integer quantity) {
        Product product = this.productService.getProductByProductId(productId).orElseThrow(() -> {
            throw new RuntimeException("No Product to Add in Cart.");
        });
        return removeToCartItemMethod.apply(userId, product, quantity);
    }

    @Override
    public Map<String, List<CartItem>> getUserCarts(String id) {
        Function<String, Cart> cartFunction = this.cartMethodReferences::getOrCreateCart;
        Cart cart = cartFunction.apply(id);
        return this.cartItemRepository.findByCartId(cart.getId()).stream()
                .collect(Collectors.groupingBy(CartItem::getSellerId));
    }

    @SuppressWarnings("null")
    @Override
    public void deleteCartItem(List<CartItem> items) {
        this.cartItemRepository.deleteAll(items);
    }

    @Override
    public void deleteCartItemsByCartId(String userId) {
        Cart cart = this.cartRepository.findByUserId(userId).orElseThrow(() -> new RuntimeException("Cart Not Found"));
        this.cartItemRepository.deleteByCartId(cart.getId());
    }
}
