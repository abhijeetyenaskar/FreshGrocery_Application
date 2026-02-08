package com.grocery.backend.records;

import com.grocery.backend.enums.PaymentMethod;

import jakarta.validation.constraints.NotBlank;

public record DeliveryAddressInput(@NotBlank(message = "Street is Empty") String street,
                @NotBlank(message = "City is Empty") String city, @NotBlank(message = "State is Empty") String state,
                @NotBlank(message = "Postal is Empty") String postal,
                @NotBlank(message = "Phone is Empty") String phone, PaymentMethod paymentMethod) {
}
