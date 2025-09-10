package com.example.exchangeservice.mapper;


import com.example.exchangeservice.dto.ExchangeRequestDTO;
import com.example.exchangeservice.dto.ExchangeResponseDTO;
import com.example.exchangeservice.entity.ExchangeRate;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface ExchangeMapper {

    ExchangeMapper INSTANCE = Mappers.getMapper(ExchangeMapper.class);

    @Mapping(target = "fromCurrency", source = "fromCurrency")
    @Mapping(target = "toCurrency", source = "toCurrency")
    ExchangeRate toEntity(ExchangeRequestDTO dto);


    @Mapping(source = "fromCurrency", target = "fromCurrency")
    @Mapping(source = "toCurrency", target = "toCurrency")
    @Mapping(source = "preciseRate", target = "preciseRate")
    @Mapping(source = "roundedRate", target = "roundedRate")
    @Mapping(source = "preciseConvertedAmount", target = "preciseConvertedAmount")
    @Mapping(source = "roundedConvertedAmount", target = "roundedConvertedAmount")
    ExchangeResponseDTO toDTO(ExchangeRate exchangeRate);}
