import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const RatesWrapper = styled.div`
  animation: ${fadeIn} 0.5s ease-in-out;
  background-color: #ffffff;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
`;

const Section = styled.div`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h3`
  color: var(--primary-color);
  border-bottom: 2px solid var(--primary-color);
  padding-bottom: 10px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const InputGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  flex-grow: 1;
  padding: 18px;
  border: 2px solid #eee;
  border-radius: 10px;
  font-size: 18px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
  }
`;

const Button = styled.button`
  padding: 0 30px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--secondary-color);
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const ResultCard = styled.div`
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
`;

const RateList = styled.ul`
  list-style: none;
  padding: 0;
`;

const RateListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const ErrorMessage = styled.p`
  color: #e74c3c;
`;

interface CurrencyRate {
  id: number;
  currencyPair: string;
  rate: number;
}

const RatesTitle = styled.h2`
  text-align: center;
  color: var(--primary-color);
  font-size: 2.5em;
  font-weight: 700;
  margin-bottom: 15px;
`;

const Rates = () => {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [currencyPair, setCurrencyPair] = useState('USD-EUR');
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [latestRate, setLatestRate] = useState<CurrencyRate | null>(null);
  const [loadingRates, setLoadingRates] = useState(false);
  const [loadingLatest, setLoadingLatest] = useState(false);
  const [errorRates, setErrorRates] = useState<string | null>(null);
  const [errorLatest, setErrorLatest] = useState<string | null>(null);

  const prevRatesRef = useRef<Map<string, number>>(new Map());
  const prevLatestRateRef = useRef<number | null>(null);

  const fetchRatesByBase = async () => {
    setLoadingRates(true);
    setErrorRates(null);
    try {
      const response = await axios.get(`/api/exchange-rate/currency-rates/by-base?base=${baseCurrency}`);
      prevRatesRef.current = new Map(response.data.map((r: CurrencyRate) => [r.currencyPair, r.rate]));
      setRates(response.data);
    } catch (err) {
      setErrorRates('Failed to fetch rates.');
    } finally {
      setLoadingRates(false);
    }
  };

  const fetchLatestRate = async () => {
    setLoadingLatest(true);
    setErrorLatest(null);
    try {
      const response = await axios.get(`/api/exchange-rate/currency-rates/latest?pair=${currencyPair}`);
      if (latestRate) {
        prevLatestRateRef.current = latestRate.rate;
      }
      setLatestRate(response.data);
    } catch (err) {
      setErrorLatest('Failed to fetch latest rate.');
    } finally {
      setLoadingLatest(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (rates.length > 0) fetchRatesByBase();
      if (latestRate) fetchLatestRate();
    }, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, [rates, latestRate]);

  return (
    <RatesWrapper>
      <RatesTitle>📊 Explore Exchange Rates</RatesTitle>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Dive into detailed currency rates and track their movements. 🔍
      </p>
      <Section>
        <SectionTitle>📈 Rates by Base Currency</SectionTitle>
        <InputGroup>
          <Input
            type="text"
            value={baseCurrency}
            onChange={(e) => setBaseCurrency(e.target.value.toUpperCase())}
            placeholder="Enter base currency (e.g., USD)"
          />
          <Button onClick={fetchRatesByBase} disabled={loadingRates}>
            {loadingRates ? 'Fetching...' : 'Get Rates'}
          </Button>
        </InputGroup>
        {errorRates && <ErrorMessage>{errorRates}</ErrorMessage>}
        {rates.length > 0 && (
          <ResultCard>
            <RateList>
              {rates.map(rate => {
                if (!rate.currencyPair) return null;
                const [base, target] = rate.currencyPair.split('/');
                return (
                  <RateListItem key={rate.id}>
                    <strong>{base} / {target}</strong>
                    <span>
                      {rate.rate}
                    </span>
                  </RateListItem>
                );
              })}
            </RateList>
          </ResultCard>
        )}
      </Section>

      <Section>
        <SectionTitle>📊 Latest Rate by Pair</SectionTitle>
        <InputGroup>
          <Input
            type="text"
            value={currencyPair}
            onChange={(e) => setCurrencyPair(e.target.value.toUpperCase())}
            placeholder="Enter currency pair (e.g., USD-EUR)"
          />
          <Button onClick={fetchLatestRate} disabled={loadingLatest}>
            {loadingLatest ? 'Fetching...' : 'Get Rate'}
          </Button>
        </InputGroup>
        {errorLatest && <ErrorMessage>{errorLatest}</ErrorMessage>}
        {latestRate && latestRate.currencyPair && (
          <ResultCard>
            <p>
              <strong>{latestRate.currencyPair.split('/')[0]} / {latestRate.currencyPair.split('/')[1]}:</strong> {latestRate.rate}
            </p>
          </ResultCard>
        )}
      </Section>
    </RatesWrapper>
  );
};

export default Rates;
