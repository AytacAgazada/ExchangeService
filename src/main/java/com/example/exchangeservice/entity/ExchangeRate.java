package com.example.exchangeservice.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "exchange_rate")
public class ExchangeRate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 3)
    private String fromCurrency;

    @Column(nullable = false, length = 3)
    private String toCurrency;

    //Tam dəqiq məzənnə (precise)
    @Column(nullable = false, precision = 19, scale = 10)
    private BigDecimal preciseRate;

    // Yuvarlaqlaşdırılmış məzənnə (display)
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal roundedRate;

    // Hesablama üçün converted amount (precise)
    @Column(nullable = false, precision = 19, scale = 10)
    private BigDecimal preciseConvertedAmount;

    // Display üçün converted amount
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal roundedConvertedAmount;

    public static ExchangeRate buildAndRound(String fromCurrency, String toCurrency, BigDecimal preciseRate, BigDecimal fromAmount) {

        // Dəqiq çevrilməni hesablayırıq
        BigDecimal preciseConvertedAmount = fromAmount.multiply(preciseRate);

        // Yuvarlaqlaşdırılmış məzənnə və çevrilmiş məbləği hesablayırıq
        BigDecimal roundedRate = preciseRate.setScale(2, RoundingMode.HALF_UP);
        BigDecimal roundedConvertedAmount = preciseConvertedAmount.setScale(2, RoundingMode.HALF_UP);

        return ExchangeRate.builder()
                .fromCurrency(fromCurrency)
                .toCurrency(toCurrency)
                .preciseRate(preciseRate)
                .roundedRate(roundedRate)
                .preciseConvertedAmount(preciseConvertedAmount)
                .roundedConvertedAmount(roundedConvertedAmount)
                .build();
    }
}
