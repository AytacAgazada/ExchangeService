import { useState, useEffect } from 'react';
import axios from 'axios';
import styled, { keyframes } from 'styled-components';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

const scroll = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
`;

const TickerWrapper = styled.div`
  background-color: #2c3e50;
  color: white;
  padding: 15px 0;
  overflow: hidden;
  white-space: nowrap;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
`;

const TickerContent = styled.div`
  display: inline-block;
  animation: ${scroll} 60s linear infinite;
`;

const TickerItem = styled.span`
  margin: 0 25px;
  font-size: 16px;
`;

const RateUp = styled.span`
  color: #27ae60;
`;

const RateDown = styled.span`
  color: #e74c3c;
`;

interface CurrencyRate {
  currencyPair: string;
  rate: number;
}

const PriceTicker = () => {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [previousRates, setPreviousRates] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await axios.get('/api/exchange-rate/currency-rates/all');
        const newRates = response.data.filter((rate: any) => rate && rate.currencyPair);
        setRates(newRates);

        const newRatesMap = new Map<string, number>();
        newRates.forEach((rate: CurrencyRate) => {
          newRatesMap.set(rate.currencyPair, rate.rate);
        });

        setPreviousRates(newRatesMap);
      } catch (error) {
        console.error('Failed to fetch rates for ticker', error);
      }
    };

    fetchRates();
    const interval = setInterval(fetchRates, 10000); // Poll every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const getRateChange = (currencyPair: string, currentRate: number) => {
    const previousRate = previousRates.get(currencyPair);
    if (previousRate === undefined || previousRate === currentRate) {
      return null; // No change or first fetch
    }
    return currentRate > previousRate ? 'up' : 'down';
  };

  return (
    <TickerWrapper>
      <TickerContent>
        {rates.map(rate => {
          if (!rate.currencyPair) return null;
          const change = getRateChange(rate.currencyPair, rate.rate);
          const [base, target] = rate.currencyPair.split('/');
          return (
            <TickerItem key={rate.currencyPair}>
              <strong>{base}/{target} =</strong> {rate.rate.toFixed(4)}
              {change === 'up' && <RateUp> <FaArrowUp /> </RateUp>}
              {change === 'down' && <RateDown> <FaArrowDown /> </RateDown>}
            </TickerItem>
          );
        })}
      </TickerContent>
    </TickerWrapper>
  );
};

export default PriceTicker;