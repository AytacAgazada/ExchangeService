import { useState } from 'react';
import './App.css';
import Converter from './components/Converter';
import AllRates from './components/AllRates';
import Rates from './components/Rates';
import { FaExchangeAlt, FaGlobe, FaChartLine } from 'react-icons/fa';

function App() {
  const [activeTab, setActiveTab] = useState('converter');

  const renderContent = () => {
    switch (activeTab) {
      case 'converter':
        return <Converter />;
      case 'all-rates':
        return <AllRates />;
      case 'rates':
        return <Rates />;
      default:
        return <Converter />;
    }
  };

  return (
    <div className="App">
      <div className="tabs">
        <div className={`tab ${activeTab === 'converter' ? 'active' : ''}`} onClick={() => setActiveTab('converter')}>
          <FaExchangeAlt /> Converter
        </div>
        <div className={`tab ${activeTab === 'all-rates' ? 'active' : ''}`} onClick={() => setActiveTab('all-rates')}>
          <FaGlobe /> All Rates
        </div>
        <div className={`tab ${activeTab === 'rates' ? 'active' : ''}`} onClick={() => setActiveTab('rates')}>
          <FaChartLine /> Rates
        </div>
      </div>
      <div className="tab-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
