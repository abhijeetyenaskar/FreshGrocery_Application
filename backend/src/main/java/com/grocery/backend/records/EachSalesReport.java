package com.grocery.backend.records;

public record EachSalesReport(int totalOrders, double totalSales, double totalRevenue, double totalQuantitySold,
        double taxAmount, double totalAmount) {

}
