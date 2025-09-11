import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import styled, { keyframes } from 'styled-components';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';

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

const AllRatesWrapper = styled.div`
  animation: ${fadeIn} 0.5s ease-in-out;
  background-color: #ffffff;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
`;

const Title = styled.h2`
  text-align: center;
  color: var(--primary-color);
  font-size: 2.5em; /* Increased font size */
  font-weight: 700; /* Bolder font weight */
  margin-bottom: 15px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;

const Th = styled.th`
  background-color: var(--primary-color);
  color: white;
  padding: 15px;
  text-align: left;
`;

const Td = styled.td`
  padding: 15px;
  border-bottom: 1px solid #eee;
`;

const Tr = styled.tr`
  &:nth-child(even) {
    background-color: #f9f9f9;
  }
  &:hover {
    background-color: #f0f0f0;
    cursor: pointer;
  }
`;

const ErrorMessage = styled.p`
  color: #e74c3c;
  text-align: center;
`;

interface RateChangeProps {
  change: 'up' | 'down' | 'stable';
}

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const RateChange = styled.span<RateChangeProps>`
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${(props) => {
    if (props.change === 'up') return '#27ae60';
    if (props.change === 'down') return '#e74c3c';
    return '#888'; // Stable color
  }};
  animation: ${(props) => (props.change !== 'stable' ? pulse : 'none')} 0.5s ease-in-out;
`;

interface CurrencyRate {
  id: number;
  currencyPair: string;
  rate: number;
}

const AllRates = () => {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const prevRatesRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const fetchAllRates = async () => {
      try {
        const response = await axios.get('/api/exchange-rate/currency-rates/all');
        const validRates = response.data.filter((rate: any) => rate && rate.currencyPair);
        
        // Store previous rates before updating
        prevRatesRef.current = new Map(rates.map(r => [r.currencyPair, r.rate]));

        setRates(validRates);
      } catch (err) {
        setError('Failed to fetch rates.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllRates();
    const interval = setInterval(fetchAllRates, 10000); // Poll every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const getRateChange = (currencyPair: string, currentRate: number): 'up' | 'down' | 'stable' | null => {
    const previousRate = prevRatesRef.current.get(currencyPair);
    if (previousRate === undefined) return null; // First fetch, no previous rate
    if (previousRate === currentRate) return 'stable';
    return currentRate > previousRate ? 'up' : 'down';
  };

  if (loading) {
    return <p>Loading all rates...</p>;
  }

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  return (
    <AllRatesWrapper>
      <Title>🌍 All Available Currency Rates</Title>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Stay informed with real-time exchange rates from around the globe. 📈
      </p>
      <Table>
        <thead>
          <tr>
            <Th>Currency Pair</Th>
            <Th>Rate</Th>
          </tr>
        </thead>
        <tbody>
          {rates.map((rate) => {
            if (!rate.currencyPair) return null;
            const change = getRateChange(rate.currencyPair, rate.rate);
            const [base, target] = rate.currencyPair.split('/');
            return (
              <Tr key={rate.id}>
                <Td>{base}/{target}</Td>
                <Td>
                  {rate.rate.toFixed(4)}
                  {change && (
                    <RateChange change={change}>
                      {change === 'up' ? <FaArrowUp /> : change === 'down' ? <FaArrowDown /> : '-'}
                    </RateChange>
                  )}
                </Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>
    </AllRatesWrapper>
  );
};

export default AllRates;
