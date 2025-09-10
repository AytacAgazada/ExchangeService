Tamam, sən verdiyin məlumatı daha **səliqəli və oxunaqlı** şəkildə strukturlaşdırdım:

---

# **ExchangeService Microservice**

## **Overview**

ExchangeService, Real-time Exchange Platform-un əsas komponentidir və istifadəçilərin valyuta çevirmə əməliyyatlarını idarə edir.

* CurrencyRateService-dən ən son valyuta məzənnələrini alır və çevirmə əməliyyatlarını həyata keçirir.
* Frontend üçün əsas GraphQL endpoint rolunu oynayır, istifadəçilərin ehtiyacına uyğun məlumat təmin edir.

---

## **Key Features**

1. **Currency Conversion**: İstifadəçinin göndərdiyi məbləği bir valyutadan digərinə çevirir.
2. **Exchange History**: Hər bir çevirmə əməliyyatını verilənlər bazasında saxlayır, tam tarixçəni təmin edir.
3. **Microservice Communication**: OpenFeign client vasitəsilə CurrencyRateService ilə əlaqə qurur.
4. **API Exposure**:

    * REST API – standart əməliyyatlar üçün
    * GraphQL API – frontend üçün çevik və dəqiq məlumat sorğuları
5. **Service Discovery**: Eureka Server-ə qeydiyyat, digər mikrosistemlərlə asan əlaqə.

---

## **API Endpoints**

### **REST Endpoints**

| Method | Endpoint                | Description                                                                                 |
| ------ | ----------------------- | ------------------------------------------------------------------------------------------- |
| POST   | `/api/exchange/convert` | İstifadəçi tərəfindən göndərilən məlumat əsasında valyuta çevirmə əməliyyatı həyata keçirir |
| GET    | `/api/exchange/history` | Bütün tarixçə əməliyyatlarını siyahı şəklində qaytarır                                      |

### **GraphQL Endpoints**

* Endpoint: `/graphql`
* Dəstəklənən sorğular:

    * **Query**: Müəyyən valyuta məzənnələrini əldə etmək (məsələn, `exchangeRate(from: "USD", to: "EUR")`)
    * **Mutation**: Valyuta çevirmə əməliyyatı aparmaq (məsələn, `convertCurrency(request: ...)`)

---

## **Dependencies**

* `spring-boot-starter-web`: RESTful API-lər üçün əsas
* `spring-boot-starter-data-jpa`: Relational database ilə işləmək üçün
* `spring-cloud-starter-openfeign`: Mikroservislər arası əlaqə üçün declarative REST client
* `spring-cloud-starter-netflix-eureka-client`: Eureka vasitəsilə xidmət qeydiyyatı və kəşf
* `spring-boot-starter-validation`: DTO-ların validasiyası
* `lombok`: Boilerplate kodunu azaltmaq üçün
* `mapstruct-processor`: DTO və entity-lər arasında type-safe mapping üçün

---

## **Architecture**

* ExchangeService, CurrencyRateService ilə real-time valyuta məzənnələrini əldə edir.
* NotificationService Kafka topic-dən istifadə edərək real-time yenilikləri WebSocket vasitəsilə frontend-ə ötürür, lakin ExchangeService bu prosesdə birbaşa iştirak etmir.
* ExchangeService-in əsas interfeysi frontend üçün GraphQL endpoint-dir.

---

## **How to Run**

1. Repository-ni klonlayın.
2. `exchange-service` qovluğuna keçin.
3. Eureka Server və CurrencyRateService-in işlədiyinə əmin olun.
4. Servisi build edin:

   ```bash
   ./mvnw clean install
   ```
5. Tətbiqi işə salın:

   ```bash
   java -jar target/exchange-service-1.0.0.jar
   ```

* Servis konfiqurasiya edilmiş portda (məsələn, 8082) başlayacaq və Eureka server-ə qeydiyyatdan keçəcək.

---

Əgər istəyirsən, mən bunu **vizual arxitektura diagramı ilə** də təqdim edə bilərəm ki, mikrosistemlər arası əlaqələr dərhal gözə çarpsın. İstəyirsən?
