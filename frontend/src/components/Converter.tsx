import { useState, useEffect } from 'react';
import axios from 'axios';
import styled, { keyframes } from 'styled-components';
import { FaExchangeAlt } from 'react-icons/fa';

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

const ConverterWrapper = styled.div`
  animation: ${fadeIn} 0.5s ease-in-out;
  background-color: #ffffff;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
`;

const InputRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 15px;
`;

const InputGroup = styled.div`
  position: relative;
  flex-grow: 1;
`;

const Input = styled.input`
  width: 100%;
  padding: 18px;
  border: 2px solid #eee;
  border-radius: 10px;
  font-size: 18px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--primary-color);
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  }
`;

const AutocompleteList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 10px;
  list-style: none;
  padding: 0;
  margin-top: 5px;
  max-height: 200px;
  overflow-y: auto;
  z-index: 100;
`;

const AutocompleteItem = styled.li`
  padding: 10px 15px;
  cursor: pointer;

  &:hover {
    background-color: #f5f5f5;
  }
`;

const SwapButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--primary-color);
  font-size: 24px;
  padding: 10px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background-color: #f5f5f5;
    transform: rotate(180deg);
  }
`;

const ConvertButton = styled.button`
  width: 100%;
  padding: 18px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover {
    background-color: var(--secondary-color);
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0,0,0,0.15);
  }

  &:active {
    transform: translateY(0);
    box-shadow: none;
    background-color: var(--primary-color);
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const ResultWrapper = styled.div`
  margin-top: 30px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 10px;
  text-align: center;
  animation: ${fadeIn} 0.5s ease;
`;

const ResultText = styled.p`
  font-size: 24px;
  font-weight: 600;
  color: var(--primary-color);
  margin: 0;
`;

const ResultDetail = styled.p`
  font-size: 14px;
  color: #888;
  margin: 5px 0 0;
`;

const ErrorMessage = styled.p`
  color: #e74c3c;
  text-align: center;
`;

const ConverterTitle = styled.h2`
  text-align: center;
  color: var(--primary-color);
  font-size: 2.5em;
  font-weight: 700;
  margin-bottom: 15px;
`;

const Converter = () => {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [amount, setAmount] = useState(1);
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeInput, setActiveInput] = useState<'from' | 'to' | null>(null);
  const [result, setResult] = useState<{ exact: number; rounded: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await axios.get('/api/exchange-rate/currency-rates/all');
        const currencyCodes = response.data.map((rate: any) => rate.base);
        const uniqueCurrencyCodes = [...new Set<string>(currencyCodes)];
        setCurrencies(uniqueCurrencyCodes);
      } catch (err) {
        setError('Failed to fetch currencies.');
      }
    };
    fetchCurrencies();
  }, []);

  const handleInputChange = (value: string, type: 'from' | 'to') => {
    if (type === 'from') setFrom(value.toUpperCase());
    if (type === 'to') setTo(value.toUpperCase());

    if (value) {
      const filtered = currencies.filter(c => c.startsWith(value.toUpperCase()));
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
    setActiveInput(type);
  };

  const handleSuggestionClick = (currency: string) => {
    if (activeInput === 'from') setFrom(currency);
    if (activeInput === 'to') setTo(currency);
    setSuggestions([]);
    setActiveInput(null);
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleConvert = async () => {
    if (!from || !to || !amount) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await axios.post('/api/exchange-rate/convert', { fromCurrency: from, toCurrency: to, fromAmount: amount });
      const preciseConvertedAmount = response.data.preciseConvertedAmount;
      const roundedConvertedAmount = response.data.roundedConvertedAmount;
      setResult({
        exact: preciseConvertedAmount,
        rounded: roundedConvertedAmount,
      });
    } catch (err) {
      setError('Conversion failed. Please check the currency codes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConverterWrapper>
      <ConverterTitle>💱 Currency Converter</ConverterTitle>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Effortlessly convert currencies with live exchange rates. ✨
      </p>
      <InputRow>
        <InputGroup>
          <Input
            type="text"
            value={from}
            onChange={(e) => handleInputChange(e.target.value, 'from')}
            onFocus={() => setActiveInput('from')}
            placeholder="From"
          />
          {activeInput === 'from' && suggestions.length > 0 && (
            <AutocompleteList>
              {suggestions.map(s => <AutocompleteItem key={s} onClick={() => handleSuggestionClick(s)}>{s}</AutocompleteItem>)}
            </AutocompleteList>
          )}
        </InputGroup>
        <SwapButton onClick={handleSwap}>
          <FaExchangeAlt />
        </SwapButton>
        <InputGroup>
          <Input
            type="text"
            value={to}
            onChange={(e) => handleInputChange(e.target.value, 'to')}
            onFocus={() => setActiveInput('to')}
            placeholder="To"
          />
          {activeInput === 'to' && suggestions.length > 0 && (
            <AutocompleteList>
              {suggestions.map(s => <AutocompleteItem key={s} onClick={() => handleSuggestionClick(s)}>{s}</AutocompleteItem>)}
            </AutocompleteList>
          )}
        </InputGroup>
      </InputRow>
      <Input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        placeholder="Amount"
        style={{ marginBottom: '20px' }}
      />
      <ConvertButton onClick={handleConvert} disabled={loading}>
        {loading ? 'Converting...' : 'Convert'}
      </ConvertButton>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {result && (
        <ResultWrapper>
          <ResultText>Rounded: {result.rounded} {to}</ResultText>
          <ResultDetail>Exact: {result.exact} {to}</ResultDetail>
        </ResultWrapper>
      )}
    </ConverterWrapper>
  );
};

export default Converter;