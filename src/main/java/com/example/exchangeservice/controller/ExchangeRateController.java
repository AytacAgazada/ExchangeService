package com.example.exchangeservice.controller;

import com.example.exchangeservice.client.CurrencyRate;
import com.example.exchangeservice.client.CurrencyRateClient;
import com.example.exchangeservice.dto.ExchangeRequestDTO;
import com.example.exchangeservice.dto.ExchangeResponseDTO;
import com.example.exchangeservice.entity.ExchangeRate;
import com.example.exchangeservice.service.ExchangeRateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@Controller
@RestController
@RequestMapping("/api/exchange-rate")
@RequiredArgsConstructor
@Slf4j
public class ExchangeRateController {

    private final ExchangeRateService exchangeRateService;
    private final CurrencyRateClient currencyRateClient;

    @PostMapping("/convert")
    public ResponseEntity<ExchangeResponseDTO> convertCurrency(@Valid @RequestBody ExchangeRequestDTO requestDTO) {
        log.info("API call received for currency conversion: {}", requestDTO);
        ExchangeResponseDTO responseDTO = exchangeRateService.convertCurrency(requestDTO);
        return ResponseEntity.ok(responseDTO);
    }

    @GetMapping("/history")
    public ResponseEntity<List<ExchangeRate>> getExchangeHistory() {
        log.info("API call received for exchange history.");
        List<ExchangeRate> history = exchangeRateService.getExchangeHistory();
        return ResponseEntity.ok(history);
    }

    @GetMapping("/currency-rates/latest")
    public ResponseEntity<Optional<CurrencyRate>> getLatestRate(@RequestParam("pair") String currencyPair){
        log.info("Fetching latest rate for pair: {}", currencyPair);
        return ResponseEntity.ok(currencyRateClient.getLatestRate(currencyPair));
    }

    @GetMapping("/currency-rates/all")
    public ResponseEntity<List<CurrencyRate>> getAllRates(){
        log.info("Fetching all currency rates.");
        return ResponseEntity.ok(currencyRateClient.getAllRates());
    }

    @GetMapping("/currency-rates/by-base")
    public ResponseEntity<List<CurrencyRate>> getLatestRatesByBase(@RequestParam("base") String base){
        log.info("Fetching rates by base currency: {}", base);
        return ResponseEntity.ok(currencyRateClient.getLatestRatesByBase(base));
    }

}
