package com.example.exchangeservice.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@OpenAPIDefinition(
        info = @Info(
                title = "Exchange Service API",
                version = "1.0",
                description = "Currency exchange & rate lookup microservice",
                contact = @Contact(
                        name = "Aytac Agazada",
                        url = "https://github.com/AytacAgazada/ExchangeService"
                )
        )
)
@Configuration
public class OpenAPI {
}
