package com.example.exchangeservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.*;

@FeignClient(name = "exchange-service", url = "${exchange-service.url}",path = "/api/currency-rates")
public interface CurrencyRateClient {

    @GetMapping("/latest")
    public Optional<CurrencyRate> getLatestRate(@RequestParam("pair") String currencyPair);

    @GetMapping("/all")
    public List<CurrencyRate> getAllRates();

    @GetMapping("/by-base")
    public List<CurrencyRate> getLatestRatesByBase(@RequestParam("base") String base);

}
