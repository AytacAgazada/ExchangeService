package com.example.exchangeservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExchangeResponseDTO {
    private String fromCurrency;
    private String toCurrency;
    private BigDecimal preciseRate;
    private BigDecimal roundedRate;
    private BigDecimal preciseConvertedAmount;
    private BigDecimal roundedConvertedAmount;
}
