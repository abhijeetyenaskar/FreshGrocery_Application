package com.grocery.backend.methodreferences.order;

import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

import org.springframework.stereotype.Service;

import com.grocery.backend.enums.OverallOrderStatus;
import com.grocery.backend.enums.PaymentMethod;
import com.grocery.backend.enums.PaymentStatus;
import com.grocery.backend.enums.SellerOrderStatus;
import com.grocery.backend.models.Address;
import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.EachSellerOrders;
import com.grocery.backend.models.Order;
import com.grocery.backend.models.Product;
import com.grocery.backend.models.SellerProductItem;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.DeliveryAddressInput;
import com.grocery.backend.repositories.OrderRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderMethodReference {

    private final OrderRepository orderRepository;

    private record OrdersBySellerRecord(List<EachSellerOrders> orders, OrderTotalRecord orderTotal) {
    }

    private OrdersBySellerRecord getCartItemsBySeller(List<Product> products, Map<String, List<CartItem>> mapCartItems,
            PaymentMethod method) {
        List<EachSellerOrders> sellerOrders = mapCartItems.keySet().stream().map(sellerKey -> {
            List<SellerProductItem> orderProductBySeller = mapCartItems.get(sellerKey).stream().map(cartItem -> {
                Product product = products.stream()
                        .filter(sellerProduct -> sellerProduct.getProductId().equals(cartItem.getProductId()))
                        .findFirst()
                        .get();
                return SellerProductItem.builder().productId(product.getProductId()).quantity(cartItem.getQuantity())
                        .name(product.getName()).category(product.getCategory()).images(product.getImages())
                        .price(product.getPrice()).offerPrice(product.getOfferPrice())
                        .itemTotal(cartItem.getQuantity() * product.getOfferPrice())
                        .itemTaxAmount((cartItem.getQuantity() * product.getOfferPrice()) * product.getTax() / 100)
                        .build();
            }).toList();

            SellerTotal sellerTotal = orderProductBySeller.stream().map(item -> {
                return new SellerTotal(item.getItemTotal(), item.getItemTaxAmount());
            }).reduce(new SellerTotal(0.0, 0.0), (total, item) -> {
                total.setSellerSubTotal(total.getSellerSubTotal() + item.getSellerSubTotal());
                total.setSellerSubTaxAmount(total.getSellerSubTaxAmount() + item.getSellerSubTaxAmount());
                return total;
            });

            return EachSellerOrders.builder().sellerId(sellerKey)
                    .sellerName("SID" + sellerKey.substring(sellerKey.length() - 4)).items(orderProductBySeller)
                    .subTotal(sellerTotal.getSellerSubTotal()).taxAmount(sellerTotal.getSellerSubTaxAmount())
                    .sellerTotal(sellerTotal.getSellerSubTaxAmount() + sellerTotal.getSellerSubTotal())
                    .paymentMethod(method).paymentStatus(PaymentStatus.PENDING)
                    .status(SellerOrderStatus.PENDING).build();
        }).toList();
        OrderTotalRecord totalOrder = sellerOrders.stream()
                .map(item -> new OrderTotalRecord(item.getSubTotal(), item.getTaxAmount(), item.getSellerTotal()))
                .reduce(new OrderTotalRecord(0.0, 0.0, 0.0), (total, item) -> {
                    total.setSubTotalAmount(total.getSubTotalAmount() + item.getSubTotalAmount());
                    total.setTotalTax(total.getTotalTax() + item.getTotalTax());
                    total.setGrandTotal(total.getGrandTotal() + item.getGrandTotal());
                    return total;
                });
        return new OrdersBySellerRecord(sellerOrders, totalOrder);
    }

    @SuppressWarnings("null")
    public CompletableFuture<Order> placeOrder(List<Product> products, AuthenticatedContextHolder user,
            Map<String, List<CartItem>> mapCartItems,
            DeliveryAddressInput delivery) {

        return CompletableFuture.supplyAsync(() -> {
            OrdersBySellerRecord cartItemsBySeller = this.getCartItemsBySeller(products, mapCartItems,
                    delivery.paymentMethod());

            Order order = Order.builder().userId(user.id()).userName(user.name())
                    .sellerOrders(cartItemsBySeller.orders())
                    .totalAmount(cartItemsBySeller.orderTotal.getSubTotalAmount())
                    .totalTax(cartItemsBySeller.orderTotal.getTotalTax())
                    .grandTotal(cartItemsBySeller.orderTotal.getGrandTotal())
                    .overallStatus(OverallOrderStatus.PENDING)
                    .address(Address.builder().street(delivery.street()).city(delivery.city()).state(delivery.state())
                            .postal(delivery.postal()).phone(delivery.phone()).build())
                    .build();
            return this.orderRepository.save(order);
        });

    }
}
