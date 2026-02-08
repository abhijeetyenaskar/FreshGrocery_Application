package com.grocery.backend.services.orderservice;

import java.time.Instant;
import java.time.YearMonth;
import java.time.ZoneOffset;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.grocery.backend.customfunctionals.order.PlaceOrder;
import com.grocery.backend.enums.OverallOrderStatus;
import com.grocery.backend.enums.PaymentStatus;
import com.grocery.backend.enums.SellerOrderStatus;
import com.grocery.backend.enums.TransactionStatus;
import com.grocery.backend.methodreferences.order.OrderMethodReference;
import com.grocery.backend.models.CartItem;
import com.grocery.backend.models.EachSellerOrders;
import com.grocery.backend.models.Order;
import com.grocery.backend.models.Product;
import com.grocery.backend.models.SellerProductItem;
import com.grocery.backend.models.Transaction;
import com.grocery.backend.records.AuthenticatedContextHolder;
import com.grocery.backend.records.DeliveryAddressInput;
import com.grocery.backend.records.EachSalesReport;
import com.grocery.backend.records.OrderUpdateData;
import com.grocery.backend.records.SalesReportByDates;
import com.grocery.backend.records.SellerOrders;
import com.grocery.backend.repositories.OrderRepository;
import com.grocery.backend.services.cartservices.CartService;
import com.grocery.backend.services.productservice.ProductService;
import com.grocery.backend.services.sseservice.SseService;
import com.grocery.backend.services.transactionservice.TransactionService;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final OrderMethodReference orderMethodReference;
    private final CartService cartService;
    private final SseService sseService;
    private final ProductService productService;
    private final TransactionService transactionService;
    private final List<Product> products;
    private final EnumSet<SellerOrderStatus> activeStatuses;

    public OrderServiceImpl(OrderRepository orderRepository, OrderMethodReference orderMethodReference,
            CartService cartService, SseService sseService, ProductService productService,
            TransactionService transactionService) {
        this.orderRepository = orderRepository;
        this.orderMethodReference = orderMethodReference;
        this.cartService = cartService;
        this.sseService = sseService;
        this.productService = productService;
        this.transactionService = transactionService;
        this.activeStatuses = EnumSet.of(
                SellerOrderStatus.CANCELLED,
                SellerOrderStatus.REJECTED,
                SellerOrderStatus.RETURNED);
        this.products = this.productService.getGroupedProductsBySeller().stream().flatMap(i -> i.products().stream())
                .collect(Collectors.toList());

    }

    @Override
    public void placeOrder(AuthenticatedContextHolder user, Map<String, List<CartItem>> mapCartItems,
            DeliveryAddressInput delivery) {

        if (mapCartItems.isEmpty()) {
            throw new RuntimeException("No CartItems Found to Place Order");
        }
        PlaceOrder placeOrderFunction = this.orderMethodReference::placeOrder;
        placeOrderFunction.checkoutOrder(products, user, mapCartItems, delivery)
                .whenComplete((result, throwable) -> {
                    if (throwable != null) {
                    } else {
                        result.getSellerOrders().stream().flatMap(item -> item.getItems().stream())
                                .forEach(product -> {
                                    Product sellerProduct = this.products.stream()
                                            .filter(pf -> pf.getProductId().equals(product.getProductId())).limit(1)
                                            .findFirst().get();
                                    sellerProduct.setStockCount(sellerProduct.getStockCount() - product.getQuantity());
                                    this.productService.updateProduct(sellerProduct);
                                });
                        this.cartService.deleteCartItemsByCartId(result.getUserId());

                        this.transactionService.createCodTransaction(result);

                        this.sseService.sendEmitterEvent(result.getUserId(), "ORDER_PLACED",
                                "Order Successfully Placed.");

                        result.getSellerOrders().stream().forEach(orders -> {
                            this.sseService.sendEmitterEvent(orders.getSellerId(), "ORDER_PLACED",
                                    "Hurry Up! You got new Order.");
                        });

                    }
                });
    }

    @Override
    public List<Order> ordersByUserId(String userId) {
        return this.orderRepository.findAllByUserId(userId);
    }

    @Override
    public List<SellerOrders> ordersBySellerId(String sellerId) {

        List<SellerOrders> sellerOrders = new ArrayList<>();

        this.orderRepository.findAll().stream().forEach(order -> {

            Optional<EachSellerOrders> sellerOrderList = order.getSellerOrders().stream()
                    .filter(i -> i.getSellerId().equals(sellerId)).limit(1).findFirst();
            if (sellerOrderList.isPresent()) {
                EachSellerOrders eachSellerOrders = sellerOrderList.get();
                sellerOrders.add(SellerOrders.builder().orderId(order.getOrderId()).orderDate(order.getOrderDate())
                        .userId(order.getUserId()).address(order.getAddress()).userName(order.getUserName())
                        .sellerOrderTotal(eachSellerOrders.getSellerTotal())
                        .sellerOrders(eachSellerOrders).build());
            }
        });

        return sellerOrders;
    }

    @SuppressWarnings("null")
    @Override
    public Order findOrderById(String orderId) {
        return this.orderRepository.findById(orderId).orElse(null);
    }

    @SuppressWarnings("null")
    @Override
    public void saveOrder(Order order) {
        this.orderRepository.save(order);
    }

    @SuppressWarnings("null")
    @Override
    public CompletableFuture<Order> orderPaymentBySeller(String orderId, String sellerId, String paymentType) {

        return CompletableFuture.supplyAsync(() -> {

            Order order = orderRepository.findById(orderId)
                    .orElseThrow(() -> new IllegalArgumentException("Order not found"));

            Transaction transaction = transactionService
                    .getTransactionByOrderIdAndSellerId(orderId, sellerId)
                    .orElseThrow(() -> new IllegalStateException("Transaction not found for seller"));

            try {
                transaction.setPaymentType(paymentType);
                transaction.setStatus(TransactionStatus.SUCCESS);
                transaction.setUpdatedAt(Instant.now());
                Transaction saveTransaction = transactionService.saveTransaction(transaction);
                this.sseService.sendEmitterEvent(saveTransaction.getUserId(), "TRANSACTION_UPDATE",
                        Map.of("id", saveTransaction.getId(), "status", saveTransaction.getStatus()));

                this.sseService.sendEmitterEvent(saveTransaction.getSellerId(), "TRANSACTION_UPDATE",
                        Map.of("id", saveTransaction.getId(), "status", saveTransaction.getStatus()));

                order.getSellerOrders().forEach(sellerOrder -> {
                    if (sellerOrder.getSellerId().equals(sellerId)) {
                        sellerOrder.setPaymentStatus(PaymentStatus.PAID);
                        sellerOrder.setStatus(SellerOrderStatus.DELIVERED);
                    }
                });
                order.setOverallStatus(calculateOverallStatus(order));
                order = orderRepository.save(order);

            } catch (Exception ex) {

                transaction.setStatus(TransactionStatus.FAILED);
                transaction.setPaymentType(paymentType);
                transaction.setFailureReason(ex.getMessage());
                transaction.setUpdatedAt(Instant.now());
                Transaction saveTransaction = transactionService.saveTransaction(transaction);
                this.sseService.sendEmitterEvent(saveTransaction.getUserId(), "TRANSACTION_UPDATE",
                        Map.of("id", saveTransaction.getId(), "status", saveTransaction.getStatus()));

                this.sseService.sendEmitterEvent(saveTransaction.getSellerId(), "TRANSACTION_UPDATE",
                        Map.of("id", saveTransaction.getId(), "status", saveTransaction.getStatus()));
                throw ex;
            }
            return order;
        });

    }

    @Override
    @Transactional
    public CompletableFuture<Order> updateSellerStatus(OrderUpdateData orderUpdate) {

        return CompletableFuture.supplyAsync(() -> {

            @SuppressWarnings("null")
            Order order = orderRepository.findById(orderUpdate.orderId())
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            order.getSellerOrders().stream()
                    .filter(s -> s.getSellerId().equals(orderUpdate.sellerId()))
                    .findFirst()
                    .ifPresent(s -> {
                        if (orderUpdate.status().name().equals("CANCELLED")
                                || orderUpdate.status().name().equals("REJECTED")) {

                            this.transactionService
                                    .getTransactionByOrderIdAndSellerId(orderUpdate.orderId(),
                                            s.getSellerId())
                                    .ifPresent(transaction -> {
                                        transaction.setFailureReason("Order Cancelled.");
                                        transaction.setStatus(TransactionStatus.CANCELLED);
                                        transaction.setUpdatedAt(Instant.now());
                                        this.transactionService.saveTransaction(transaction);
                                    });

                            s.getItems().stream().forEach(i -> {
                                this.productService.getProductByProductId(i.getProductId())
                                        .ifPresent(product -> {
                                            product.setStockCount(product.getStockCount() + i.getQuantity());
                                            this.productService.updateProduct(product);
                                        });
                            });
                        }
                        /* email for refund if order is returned or cancelled */
                        s.setStatus(orderUpdate.status());
                    });

            order.setOverallStatus(calculateOverallStatus(order));
            return orderRepository.save(order);
        });

    }

    /*
     * private record OverallOrderStatusRecord(String orderId, OverallOrderStatus
     * status) {
     * }
     * 
     * @Scheduled(fixedDelay = 60000) // every 1 minute
     * public void syncOverallOrderStatus() {
     * 
     * List<Order> orders = orderRepository.findAll();
     * for (Order order : orders) {
     * OverallOrderStatus calculatedStatus = calculateOverallStatus(order);
     * if (order.getOverallStatus() != calculatedStatus) {
     * order.setOverallStatus(calculatedStatus);
     * System.out.println(order.getOrderId() + " : " +order.getOverallStatus());
     * Order save = orderRepository.save(order);
     * this.sseService.sendEmitterEvent(save.getUserId(), "OVERALL",
     * new OverallOrderStatusRecord(save.getOrderId(), calculatedStatus));
     * }
     * }
     * }
     */

    private OverallOrderStatus calculateOverallStatus(Order order) {

        List<SellerOrderStatus> statuses = order.getSellerOrders()
                .stream()
                .map(EachSellerOrders::getStatus)
                .toList();

        if (statuses.stream().allMatch(s -> s == SellerOrderStatus.REJECTED)) {
            return OverallOrderStatus.CANCELLED;
        }

        if (statuses.stream().allMatch(s -> s == SellerOrderStatus.DELIVERED)) {
            return OverallOrderStatus.DELIVERED;
        }
        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.DELIVERED)) {
            return OverallOrderStatus.PARTIALLY_DELIVERED;
        }

        if (statuses.stream().allMatch(s -> s == SellerOrderStatus.RETURNED)) {
            return OverallOrderStatus.RETURNED;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.RETURNED)) {
            return OverallOrderStatus.PARTIALLY_RETURNED;
        }

        if (statuses.stream().allMatch(s -> s == SellerOrderStatus.SHIPPED)) {
            return OverallOrderStatus.SHIPPED;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.SHIPPED)) {
            return OverallOrderStatus.PARTIALLY_SHIPPED;
        }

        if (statuses.stream().allMatch(s -> s == SellerOrderStatus.CANCELLED)) {
            return OverallOrderStatus.CANCELLED;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.CANCELLED)) {
            return OverallOrderStatus.PARTIALLY_CANCELLED;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.PROCESSING)) {
            return OverallOrderStatus.PROCESSING;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.PENDING)) {
            return OverallOrderStatus.PENDING;
        }

        if (statuses.stream().anyMatch(s -> s == SellerOrderStatus.CONFIRMED)) {
            return OverallOrderStatus.PARTIALLY_CONFIRMED;
        }

        return OverallOrderStatus.CONFIRMED;
    }

    @Override
    public Set<SalesReportByDates> sellerSalesReport(String sellerId, Instant start, Instant end) {

        Set<SalesReportByDates> salesReportByDates = new HashSet<>();

        Set<String> months = Set.of("Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sept", "Oct", "Nov",
                "Dec");

        Map<String, List<SellerOrders>> ordersByDates = this.ordersBySellerId(sellerId).stream()
                .filter(order -> (order.getOrderDate().isAfter(start) && order.getOrderDate().isBefore(end)))
                .collect(Collectors.groupingBy(order -> YearMonth.from(order.getOrderDate().atZone(ZoneOffset.UTC))
                        .getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH)));

        months.stream().forEach(month -> {
            if (ordersByDates.containsKey(month)) {
                List<SellerOrders> list = ordersByDates.get(month);
                List<SellerProductItem> productList = list.stream()
                        .filter(of -> of.getSellerOrders().getPaymentStatus().equals(PaymentStatus.PAID)
                                && of.getSellerOrders().getStatus().equals(SellerOrderStatus.DELIVERED))
                        .flatMap(om -> om.getSellerOrders().getItems().stream()).toList();

                double totalAmount = productList.stream().mapToDouble(md -> md.getItemTotal()).sum();
                double totalTax = productList.stream().mapToDouble(md -> md.getItemTaxAmount()).sum();
                double totalRevenue = totalAmount + totalTax;

                List<SellerProductItem> totalSalesList = list.stream()
                        .filter(of -> !this.activeStatuses.contains(of.getSellerOrders().getStatus()))
                        .flatMap(om -> om.getSellerOrders().getItems().stream()).toList();

                double totalSales = totalSalesList.stream().mapToDouble(i -> i.getItemTotal() + i.getItemTaxAmount())
                        .sum();
                double totalQuantitySold = totalSalesList.stream().mapToDouble(i -> i.getQuantity()).sum();

                salesReportByDates
                        .add(new SalesReportByDates(month, new EachSalesReport(list.size(), totalSales, totalRevenue,
                                totalQuantitySold, totalTax, totalAmount)));
            } else {
                salesReportByDates.add(new SalesReportByDates(month, new EachSalesReport(0, 0, 0, 0, 0, 0)));
            }
        });
        return salesReportByDates;

    }

}
