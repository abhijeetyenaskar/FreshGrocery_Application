package com.grocery.backend.methodreferences.order;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
class OrderTotalRecord {
    private double subTotalAmount;
    private double totalTax;
    private double grandTotal;
}
