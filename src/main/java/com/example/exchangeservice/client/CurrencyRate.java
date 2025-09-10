package com.example.exchangeservice.client;

import jakarta.persistence.Column;
import lombok.Data;

import java.time.LocalDateTime;
@Data
public class CurrencyRate {

    private Long id;

    private String currencyPair;

    private double rate;

    private LocalDateTime timestamp;
}
