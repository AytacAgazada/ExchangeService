package com.example.exchangeservice.service;

import com.example.exchangeservice.client.CurrencyRate;
import com.example.exchangeservice.client.CurrencyRateClient;
import com.example.exchangeservice.dto.ExchangeRequestDTO;
import com.example.exchangeservice.dto.ExchangeResponseDTO;
import com.example.exchangeservice.entity.ExchangeRate;
import com.example.exchangeservice.exception.CurrencyRateNotFoundException;
import com.example.exchangeservice.mapper.ExchangeMapper;
import com.example.exchangeservice.repository.ExchangeRateRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExchangeRateService {

    private final CurrencyRateClient currencyRateClient;
    private final ExchangeMapper exchangeMapper;
    private final ExchangeRateRepository exchangeRateRepository;

    public ExchangeResponseDTO convertCurrency(ExchangeRequestDTO requestDTO) {
        log.info("Received currency exchange request: {}", requestDTO);

        String currencyPair = String.format("%s/%s", requestDTO.getFromCurrency(), requestDTO.getToCurrency());

        // Düzgün dəyişiklik: `fromCurrency` dəyərini parametr kimi ötürün.
        List<CurrencyRate> ratesForBase = currencyRateClient.getLatestRatesByBase(requestDTO.getFromCurrency());
        Optional<CurrencyRate> latestRate = ratesForBase.stream()
                .filter(rate -> rate.getCurrencyPair().equals(currencyPair))
                .findFirst();

        if (latestRate.isEmpty()) {
            log.error("Currency rate not found for the requested pair: {}", currencyPair);
            throw new CurrencyRateNotFoundException("Exchange rate not found: " + currencyPair);
        }

        CurrencyRate currencyRate = latestRate.get();
        log.debug("Successfully retrieved currency rate: {}", latestRate);

        ExchangeRate exchangeRate = ExchangeRate.buildAndRound(
                requestDTO.getFromCurrency(),
                requestDTO.getToCurrency(),
                java.math.BigDecimal.valueOf(currencyRate.getRate()),
                requestDTO.getFromAmount()
        );

        exchangeRateRepository.save(exchangeRate);
        log.info("Exchange operation successfully written to the database: {}", exchangeRate);

        return exchangeMapper.toDTO(exchangeRate);
    }


    public List<ExchangeRate> getExchangeHistory(){
        log.info("Received currency exchange history request.");
        List<ExchangeRate> history = exchangeRateRepository.findAll();
        log.info("{} records found.", history.size());
        return history;
    }
}
