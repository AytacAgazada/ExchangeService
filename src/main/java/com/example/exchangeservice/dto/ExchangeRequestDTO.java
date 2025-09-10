package com.example.exchangeservice.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ExchangeRequestDTO {

    @NotBlank(message = "From currency cannot be blank.")
    @Size(min = 3, max = 3, message = "Currency code must be exactly 3 characters.")
    private String fromCurrency;

    @NotBlank(message = "To currency cannot be blank.")
    @Size(min = 3, max = 3, message = "Currency code must be exactly 3 characters.")
    private String toCurrency;

    @NotNull(message = "Amount cannot be null.")
    @DecimalMin(value = "0.01", inclusive = true, message = "Amount must be greater than zero.")
    @Digits(integer = 15, fraction = 4, message = "Amount format is invalid.")
    private BigDecimal fromAmount;
}
